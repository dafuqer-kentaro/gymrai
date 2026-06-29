import { 
  signInWithPopup, 
  GoogleAuthProvider, 
  signOut as firebaseSignOut,
  multiFactor,
  TotpMultiFactorGenerator,
  TotpSecret
} from 'firebase/auth';
import { auth } from './firebase';

const googleProvider = new GoogleAuthProvider();

export const signInWithGoogle = async () => {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    return { user: result.user, error: null };
  } catch (error: any) {
    console.error("Error signing in with Google", error);
    return { user: null, error: error.message };
  }
};

export const signUpWithEmail = async (email: string, password: string, displayName?: string) => {
  try {
    const { createUserWithEmailAndPassword, updateProfile, signOut: firebaseSignOut } = await import('firebase/auth');
    const result = await createUserWithEmailAndPassword(auth, email, password);
    if (displayName) {
      await updateProfile(result.user, { displayName });
    }
    // Option 2 Flow: Instantly sign out so they are forced to log in manually
    await firebaseSignOut(auth);
    return { user: result.user, error: null };
  } catch (error: any) {
    console.error("Error signing up with email", error);
    return { user: null, error: error.message };
  }
};

export const signInWithEmail = async (email: string, password: string) => {
  try {
    const { signInWithEmailAndPassword } = await import('firebase/auth');
    const result = await signInWithEmailAndPassword(auth, email, password);
    return { user: result.user, error: null };
  } catch (error: any) {
    console.error("Error signing in with email", error);
    return { user: null, error: error.message };
  }
};

export const signOut = async () => {
  try {
    await firebaseSignOut(auth);
    return { error: null };
  } catch (error: any) {
    console.error("Error signing out", error);
    return { error: error.message };
  }
};

// Start TOTP MFA Enrollment
export const enrollTOTP = async (): Promise<{ secret: TotpSecret | null, qrCodeUrl: string | null, error: string | null }> => {
  const user = auth.currentUser;
  if (!user) return { secret: null, qrCodeUrl: null, error: "No authenticated user" };

  try {
    const multiFactorSession = await multiFactor(user).getSession();
    const secret = await TotpMultiFactorGenerator.generateSecret(multiFactorSession);
    const qrCodeUrl = secret.generateQrCodeUrl(user.email || "User", "GYMRAI");
    return { secret, qrCodeUrl, error: null };
  } catch (error: any) {
    console.error("Error generating TOTP secret", error);
    return { secret: null, qrCodeUrl: null, error: error.message };
  }
};

// Verify and complete TOTP MFA Enrollment
export const verifyTOTP = async (secret: TotpSecret, verificationCode: string) => {
  const user = auth.currentUser;
  if (!user) return { error: "No authenticated user" };

  try {
    const multiFactorAssertion = TotpMultiFactorGenerator.assertionForEnrollment(secret, verificationCode);
    await multiFactor(user).enroll(multiFactorAssertion, "GYMRAI Authenticator");
    return { error: null };
  } catch (error: any) {
    console.error("Error verifying TOTP code", error);
    return { error: error.message };
  }
};
