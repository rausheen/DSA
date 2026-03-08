// const userMap = new Map();
// userMap.set(1,'Aline');
// userMap.set(true,'bollean key');
// userMap.set({id:2},'object key');

// console.log(userMap.get(1));
// console.log(userMap.has(true));




    //OR
// const user1={id:1,name:"rausheen"};
// const user2={id:2,name:"siddique"};

// const userSessions=new Map();
// userSessions.set(user1,{loggedinAt:"10:00",active:true});

// console.log(userSessions.get(user1));



 //OR
 const userSession=new Map();
 const alice1={id:1,name:'Rausheen'};
 const alice2={id:2,name:'Siddique'};

 userSession.set(alice1,{loggedinAt:"10:00 AM",active:true});
  userSession.set(alice2,{loggedinAt:"10:15 AM",active:true});

  console.log(userSession)