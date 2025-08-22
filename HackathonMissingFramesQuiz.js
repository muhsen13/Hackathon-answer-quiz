

//Aswar hackathon quiz, Muhsen Beshar

function find_missing_ranges(frames){

    let maxNumber = 0;
    //Find the heighest frame
    for (let i = 0; i < frames.length; i++) {
        if (frames[i] > maxNumber) maxNumber = frames[i];
    }
    let dictionary = {
        "gaps":[],
        "longest_gap":[],
        "missing_count":0
    }
    let currentLongestGapSize = 0;
    let lastGap = []

    //check if each frame is available in the list and act acordingly
    for (let i = 1; i <= maxNumber; i++) {
        if(!frames.includes(i)) {
            if(lastGap.length==0){
                lastGap.push(i)
                continue;
            }
        }else{
            if(lastGap.length==1){
                lastGap.push(i-1);
                dictionary["gaps"].push([...lastGap])
                let gapSize = lastGap[1]-lastGap[0] + 1
                dictionary["missing_count"] += gapSize;
                if(gapSize>currentLongestGapSize) {
                    currentLongestGapSize = gapSize;
                    dictionary["longest_gap"] = [...lastGap]
                }
                lastGap.length = 0;
            }
        }
    }
    return dictionary;
}