const student_details = () => {
  console.log("student_info");
  setTimeout(() => {
    let roll_numbers = [1, 2, 3, 4];
    console.log(roll_numbers);
    setTimeout(
      () => {
        const data = {
          sname: "keerthi",
          qualification: "btech",
        };
        console.log(`name is ${data.sname} 
                qualification is ${data.qualification}
                roll_numbers ${roll_numbers}`);
      },
      2000,
      roll_numbers[1]
    );
  }, 2000);
};
student_details();
