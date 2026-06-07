
"use server";

export const contactAction = async(formData) => {
//   const userName = formData.get("name")

const {name, email, Gender, date_of_birth} = Object.fromEntries(formData.entries());

await db.execute(
    'INSERT INTO users (name, email, gender, date_of_birth) VALUES (?, ?, ?, ?)', 
    [name, email, Gender, date_of_birth]
);
}

