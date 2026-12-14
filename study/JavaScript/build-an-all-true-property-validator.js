function truthCheck(collection, pre) {
  return collection.every((object) => Boolean(object[pre]));
}
