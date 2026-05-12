const horse = {
    name : "적토마",
    age : 3,
    sayHello : function(){
        console.log("제 이름은 " + this.name + "이고 제 나이는 " + this.age + "입니다.");
    },
    person : {
        name : "아기사자",
        age : 13,
        sayHello : function(){
            console.log("제 이름은 " + this.name + "이고 제 나이는 " + this.age + "입니다.");
        }
    }
}

horse.sayHello();
horse.person.sayHello();