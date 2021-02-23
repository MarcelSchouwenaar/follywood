function getHashTags(inputText) {  
    let regex = /(?:^|\s)(?:#)([a-zA-Z\d]+)/gm;
    let matches = [];
    let match;

    while ((match = regex.exec(inputText))) {
        matches.push(match[1]);
    }

    return matches;
}

function getAuthors(inputText) {  
    let regex = /(?:^|\s)(?:@)([a-zA-Z\d]+)/gm;
    let matches = [];
    let match;

    while ((match = regex.exec(inputText))) {
        matches.push(match[1]);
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
