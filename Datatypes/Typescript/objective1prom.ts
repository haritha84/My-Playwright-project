interface kindleInfo{
    name : string,
    version: number,
    stillworking: boolean,
    issue: {
        bugtittle : string,
        bugid : number,
        noofresolved: null,
    
    }



}

let kindlereport : kindleInfo = {

    name: "cava",
    version: 12.3,
    stillworking: true,
    issue:{
        bugtittle: "otpissue",
        bugid: 12456,
        noofresolved : null,
    }



}
 console.log(kindlereport)