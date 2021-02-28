function getHashTags(inputText) {  
    let regex = /(?:^|\s)(?:#)([a-zA-Z\d]+)/gm;

    let matches = [];
    let match;

    while ((match = regex.exec(inputText))) {
        const strLowerCase = match[1].toLowerCase();
        matches.push(strLowerCase);
    }
  
  console.log(inputText, matches);

    return matches;
}

function getAuthors(inputText) {  
    let regex = /(?:^|\s)(?:@)([a-zA-Z\d]+)/gm;
    let matches = [];
    let match;

    while ((match = regex.exec(inputText))) {
        
        const strLowerCase = match[1].charAt(0).toUpperCase() + match[1].slice(1);
        matches.push(strLowerCase);
    }

    return matches;
}

function removeHashTags(inputText){
    let regex = new RegExp('#([^\\s]*)','g');
    return inputText.replace(regex, '');
}

function removeAuthors(inputText){
    let regex = new RegExp('@([^\\s]*)','g');
    return inputText.replace(regex, '');
}
