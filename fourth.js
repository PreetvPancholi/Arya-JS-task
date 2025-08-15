// Question 4

function longest_word(sentance)
{
    long = '';
    current = '';
    word_count = 0;

    for(let i = 0; i < sentance.length; i++)
    {
        let word = sentance[i];

        if(word !== ' ' && word !== '.' && word !== ',')
        {
            current += word;
            word_count++;
        }
        else
        {
            if(current.length > long.length)
            {
                long = current;
            }
            current = '';
        }
    }

    console.log(long)
    console.log("Longest words has " + long.length + " characters.");


}


let sentance = `Hello !! this is a practice question.`

console.log(longest_word(sentance))
