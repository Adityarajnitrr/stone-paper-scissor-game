class user
{   constructor(name,clas)
    { this.name=name;
        this.clas=clas;

    }
    viewdata()
    {   let email="adi.gamol";
        let name="aditya ";
        console.log("email",email);
        console.log("name",name);
    }
}
class admin extends user
{ constructor(name,clas)
    {
      super(name,clas);

    }
 
}
let a=new admin("adi", "third");
let b=new user("adi", "third");