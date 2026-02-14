function permuteString(str, prefix = "", results = []) {
    if (!str.length) {
      results.push(prefix);
      return results;
    }
    
    let used = "";
  
    for (const char of str) {
      if (used.includes(char)) continue;
      used += char;
      const newStr = str.replace(char, "");
      const newPrefix = prefix + char;
      permuteString(newStr, newPrefix, results);
    }
  
    return results;
  }
  
  console.log(permuteString("cat"));
  console.log(permuteString("hello"));
  console.log(permuteString("helo"));
  console.log(permuteString("God"));
  console.log(permuteString("good"));
  console.log(permuteString("p"));
  
  