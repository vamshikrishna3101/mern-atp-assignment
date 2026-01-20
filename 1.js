/*all primitives are immutable it cant be modified once it is created
1.mutable:All referance types are mutable
2.immutable:
*/
let a=10;
a+1
a=a+1
a=a*10
console.log(a)
//operation on objects 
let emp={
    name:"vamshi",
    age:20
}
//accessing properties
console.log(emp.name)
//adding new properties
emp.city="vemulawada"
console.log(emp)
//update the propertie
emp.city="vmd"
console.log(emp.city)
//delete properties
delete emp.city
console.log(emp)
//freezeing the object
Object.freeze(emp)
emp.age=30
emp.city="vemulawada"
console.log(emp)
//printing keys
console.log(Object.keys(emp))
//returning values in array
console.log(Object.values(emp))
/*
unPack dataa(also called as destructure data)
syntax:let {variablename}=objname
this may use insted of calling test.a we can call just a.
Limitation:we cannt pass large parameters.


*/
let test={
    a1:10,
    b:"krishna",
    c:30
}
let {a1,b,c}=test
console.log(a1,b)
//complx object
let student={
    sno:10,
    sname:"vk",
    marks:[99,98,100],
    address:{city:"vmd",picode:505302},
    getdata:function(marks){
        let avg=0
        for(let i in this.marks)
        {
            avg=avg+avg[i]
        }
    
        avg=avg/this.marks.length
        return avg
      
    }
}
console.log(student.sname)
console.log(student.marks)
console.log(student.marks[0])
console.log(student.address.city)
student.getdata()
//unpacking array
let arr=['html','css','java']
let [html,css,java]=arr
console.log(html)
//inserting at begin
arr.unshift('hello')
console.log(arr)
//inserting at end
arr.push('world')
console.log(arr)
//inserting at specific location
arr.splice(1,0,'krishna')
console.log(arr)
//delete at start
arr.shift()
console.log(arr)
//pop delet at end
arr.pop()
console.log(arr)
//delete at specific synatx is arrayname.splice(indexno,delete,add)
arr.splice(2,1)
console.log(arr)
//advance methods of arrays
let marks=[99,98,100]
//filtering array
let result=marks.filter(function(element) {
    return element>40

})
console.log(result)
//writee a function that. can extract marks greater than 70 pack them in an array and return it
let array=[10,20,30,40,50,60,70,80]
let empty=[]
function greater(array) {
    for(let i=0;i<array.length;i++)
    {
        if(array[i]>=70)
        {
            empty.push(array[i])

        }
    }
    return empty
}
console.log(empty)
//above program using filter filter()
result=array.filter(function (a) {
    return a>=70
    
})
console.log(result)
//between 30 and 80
result=array.filter(function (a) {
    return a>30&&a<=90
    
})
console.log(result)
//2.map method used for tranformation. map()
let employe=[100,200,300]
//add 50 rupes hike for each employee
result=employe.map(function(a){
    return a+50

})
console.log(result)
//returning boolean values.
result=employe.map(function(a){
    return a>100

})
console.log(result)
//Arrow function
let findmin=(a,b)=>a+b
res=findmin(1,2)
console.log(res)
//1.filter using arrow=>ss
result=marks.filter((element)=>element>40)
console.log(result)
//2.map using arrow
result=marks.map((a)=>a+50)
console.log(result)
//3.reduce(take twoparameters 1.accumulater,2.element) used for aggregration. 
//accumulater which store previous complte operation.
//sum of all elements.
 result=marks.reduce((accumulater,element)=>accumulater+element)
console.log(result)
//smallest element in an array
let small=marks.reduce((accumulater,element)=>accumulater>element?element:accumulater)
console.log(small)
//complex array of abjects
let stud=[
    {
        sno:1,name:"krishna",age:21,
        sno:2,name:"vamshi",age:21,
        sno:3,name:"hari",age:24
    }
]
//find student who is less than 20
 let result1=stud.filter(studobject=>studobject.age>19)
 console.log(result1)
// increment age of vamshi for 2 years
const result2 = stud.map(element => {
    if (element.name === "vamshi") {
        return {
            sno: element.sno,
            sname: element.sname,
            age: element.age + 2
        };
    }
    return element; // FIX: return the same element for others
});

console.log(result2);

