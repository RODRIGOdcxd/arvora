import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "./firebase";

const register = async (email, password) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

    console.log("Usuario creado:", userCredential.user);
  } catch (error) {
    console.error(error.message);
  }
};