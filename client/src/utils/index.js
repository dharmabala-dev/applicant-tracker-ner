export const Capitalize = string => {
    const firstLetter = string?.slice(0, 1);
    // eslint-disable-next-line no-unsafe-optional-chaining
    return firstLetter.toUpperCase() + string?.slice(1).toLowerCase();
};

export const stringReducer = (string, count) => {
    const maxLength = count || 14;

    let truncatedText = Capitalize(string)?.slice(0, maxLength);

    if (truncatedText?.length < string?.length) {
        truncatedText += '...';
    }

    return truncatedText; // Output: "This is a long text..."
};

export const stringReducerEnd = (string, count) => {
    const maxLength = count || 14;

    let truncatedText = Capitalize(string)?.slice(0, maxLength);

    if (truncatedText?.length < string?.length) {
        truncatedText += `...${string.slice(-5)}`;
    }

    return truncatedText; // Output: "This is a long text..."
};

export const capitalizeName = name => {
    const words = name?.split(' ');
    for (let i = 0; i < words?.length; i++) {
        words[i] = words[i].charAt(0).toUpperCase() + words[i].slice(1);
    }
    return words?.join(' ');
};

export const AvatarName = name => {
    return (name?.match(/\b\w/g) || []).join('').toUpperCase().substring(0, 2);
};

