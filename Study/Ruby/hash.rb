hash1 = { "a" => 100, "b" => 200 }
hash2 = { "b" => 254, "c" => 300 }
hash1.merge(hash2)      #=> { "a" => 100, "b" => 254, "c" => 300 }

puts hash1.merge(hash2)      #=> { "a" => 100, "b" => 254, "c" => 300 }

if hash1 == hash2
  puts "hash1 and hash2 are equal"
else
  puts "hash1 and hash2 are not equal"
end