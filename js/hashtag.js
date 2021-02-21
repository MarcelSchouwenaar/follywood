function getHashTags(inputText) {  
    var regex = /(?:^|\s)(?:#)([a-zA-Z\d]+)/gm;
    var matches = [];
    var match;

    while ((match = regex.exec(inputText))) {
        matches.push(match[1]);
    }

    return matches;
}

function getAuthors(inputText) {  
    var regex = /(?:^|\s)(?:@)([a-zA-Z\d]+)/gm;
    var matches = [];
    var match;

    while ((match = regex.exec(inputText))) {
        matches.push(match[1]);
    }

    return matches;
}

function removeHashTags(inputText){
    var regexp = new RegExp('#([^\\s]*)','g');
    return inputText.replace(regexp, '');
}

function removeAuthors(inputText){
    var regexp = new RegExp('@([^\\s]*)','g');
    return inputText.replace(regexp, '');
}
