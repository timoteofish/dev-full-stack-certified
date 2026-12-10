import { existsSync, readFileSync, readdirSync, statSync, writeFileSync, renameSync, unlinkSync } from 'node:fs';
import { basename, dirname, extname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const projectRoot = dirname(fileURLToPath(import.meta.url));
const types = {
  '.js': ['JavaScript', 'javascript'],
  '.jsx': ['React', 'jsx'],
  '.py': ['Python', 'python'],
  '.rb': ['Ruby', 'ruby'],
  '.html': ['HTML', 'html'],
  '.css': ['CSS', 'css'],
};

export async function generateStudyData({ root = projectRoot } = {}) {
  root = resolve(root);
  const study = ['study', 'Study'].map((name) => join(root, name))
    .find((directory) => existsSync(directory) && statSync(directory).isDirectory());
  if (!study) throw new Error('Study directory not found');

  const activities = [];
  const walk = (directory) => {
    const entries = readdirSync(directory, { withFileTypes: true });
    const files = entries.filter((entry) => entry.isFile() && types[extname(entry.name).toLowerCase()]);
    const index = files.find((entry) => entry.name.toLowerCase() === 'index.html');
    const styles = files.find((entry) => entry.name.toLowerCase() === 'styles.css');
    const grouped = index ? [index, ...(styles ? [styles] : [])] : [];
    const makeActivity = (group, path) => {
      const paths = group.map((entry) => join(directory, entry.name));
      const parts = relative(study, path).split(sep);
      const stack = grouped.length > 1 && group === grouped ? 'HTML + CSS' : types[extname(group[0].name).toLowerCase()][0];
      const fileData = paths.map((file) => ({
        name: basename(file),
        language: types[extname(file).toLowerCase()][1],
        code: readFileSync(file, 'utf8'),
      }));
      const stats = paths.map((file) => statSync(file));
      const name = path === directory ? basename(directory) : basename(path, extname(path));
      activities.push({
        title: path === directory ? name : name.replace(/[-_]+/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase()),
        track: parts[0],
        subcategory: parts.length > 2 ? parts[1] : '',
        stack,
        language: fileData[0].language,
        size: stats.reduce((sum, stat) => sum + stat.size, 0),
        modified: new Date(Math.max(...stats.map((stat) => stat.mtimeMs))).toISOString(),
        code: fileData[0].code,
        path: parts.join('/'),
        files: fileData,
      });
    };
    if (grouped.length) makeActivity(grouped, directory);
    for (const entry of files) {
      if (!grouped.includes(entry)) makeActivity([entry], join(directory, entry.name));
    }
    for (const entry of entries) {
      if (entry.isDirectory()) walk(join(directory, entry.name));
    }
  };
  walk(study);
  activities.sort((a, b) => b.modified.localeCompare(a.modified) || a.path.localeCompare(b.path));
  const tracks = [...new Set(activities.map((item) => item.track))].sort();
  const data = { generatedAt: new Date().toISOString(), total: activities.length, tracks, activities };
  const output = join(root, 'website', 'data.js');
  const temp = `${output}.${process.pid}.tmp`;
  try {
    writeFileSync(temp, `export const STUDY_DATA = ${JSON.stringify(data, null, 2)};\n`, 'utf8');
    renameSync(temp, output);
  } finally {
    try { unlinkSync(temp); } catch (error) { if (error.code !== 'ENOENT') throw error; }
  }
  return { total: data.total, tracks, activities, output };
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const result = await generateStudyData();
  console.log(`Generated website/data.js with ${result.total} activities across ${result.tracks.length} tracks.`);
}
