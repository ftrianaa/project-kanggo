/* eslint-disable linebreak-style */
/* eslint-disable no-undef */
// import { db } from '';
import { db } from "@/configs/firebase";
import {
	signInWithEmailAndPassword,
	signOut,
	updateProfile,
} from "firebase/auth";
import {
	addDoc,
	arrayRemove,
	arrayUnion,
	collection,
	deleteDoc,
	doc,
	getDoc,
	getDocs,
	limit,
	onSnapshot,
	orderBy,
	query,
	setDoc,
	startAfter,
	startAt,
	updateDoc,
	getAggregateFromServer,
	sum,
	where,
	getCountFromServer,
	or,
} from "firebase/firestore";
import {
	deleteObject,
	getDownloadURL,
	ref,
	uploadBytes,
	uploadBytesResumable,
	uploadString,
} from "firebase/storage";

// import { errorSlack, loginSlack, logoutSlack } from "./slackApi";


// get Doc Firebase

export const getSingleDocumentFirebase = async (collectionName, docName) => {
	try {
		const docRef = doc(db, collectionName, docName);
		const docSnapshot = await getDoc(docRef);

		if (docSnapshot.exists) {
			const docData = docSnapshot.data();
			// Lakukan manipulasi data atau operasi lain jika diperlukan
			if (docData?.hasOwnProperty("id")) {
				docData.id_collections = docData.id;
			}
			return { id: docSnapshot.id, ...docData };
		} else {
			return null;
		}
	} catch (error) {
		console.error(error.message, "Failed to send  error message");
	}
};

// Example Call :
// const testData = async ()=>{
//     try {
//       const result = await getSingleDocumentFirebase('Book', 'The Secret')
//       console.log(result, 'ini resut')
//     } catch (error) {
//       console.log(error)
//     }
// }

// finish

// get collection firebase

export const getCollectionFirebase = async (collectionName, conditions = [], sortBy = null, limitValue = null, startAfterData = null) => {
	try {
		let collectionRef = collection(db, collectionName);

		// Tambahkan kondisi filter jika ada
		if (conditions.length > 0) {
			conditions.forEach((condition) => {
				const { field, operator, value } = condition;
				collectionRef = query(collectionRef, where(field, operator, value));
			});
		}

		// Tambahkan pengurutan jika ada
		if (sortBy) {
			const { field, direction } = sortBy;
			collectionRef = query(collectionRef, orderBy(field, direction));
		}

		// Tambahkan batasan jumlah dokumen jika ada
		if (limitValue) {
			collectionRef = query(collectionRef, limit(limitValue));
		}

		if (startAfterData) {
			// console.log(startAfterData)
			collectionRef = query(collectionRef, startAfter(startAfterData));
		}

		const querySnapshot = await getDocs(collectionRef);
		const collectionData = [];
		querySnapshot.forEach((doc) => {
			const docData = doc.data();
			// Lakukan manipulasi data atau operasi lain jika diperlukan
			if (docData.hasOwnProperty("id")) {
				docData.id_collections = doc.id; // Menyalin nilai properti "id" ke "id_collections"
			}
			collectionData.push({ id: doc.id, ...docData });
		});
		return collectionData; // Outputkan data koleksi ke konsol (bisa diganti sesuai kebutuhan)
	} catch (error) {
		console.error(error.message, "Failed to send  error message");
	}
};

export const getCollectionFirebaseV = async (collectionName, { conditions = [] }, { sortBy = null }, { limitValue = null }, { startAfterData = null }) => {
	try {
		let collectionRef = collection(db, collectionName);

		// Tambahkan kondisi filter jika ada
		if (conditions.length > 0) {
			conditions.forEach((condition) => {
				const { field, operator, value } = condition;
				collectionRef = query(collectionRef, where(field, operator, value));
			});
		}

		// Tambahkan pengurutan jika ada
		if (sortBy) {
			const { field, direction } = sortBy;
			collectionRef = query(collectionRef, orderBy(field, direction));
		}

		// Tambahkan batasan jumlah dokumen jika ada
		if (limitValue) {
			collectionRef = query(collectionRef, limit(limitValue));
		}

		if (startAfterData) {
			// console.log(startAfterData)
			// collectionRef = query(collectionRef, startAt(startAfterData));
		}

		const querySnapshot = await getDocs(collectionRef);
		const collectionData = [];
		querySnapshot.forEach((doc) => {
			const docData = doc.data();
			// Lakukan manipulasi data atau operasi lain jika diperlukan
			collectionData.push({ id: doc.id, ...docData });
		});
		return collectionData; // Outputkan data koleksi ke konsol (bisa diganti sesuai kebutuhan)
	} catch (error) {
		console.error(error.message, "Failed to send  error message");
	}
};

export const getCollectionFirebaseVI = async (collectionName, { conditions = [] }, { sortBy = null }, { limitValue = null }, { startAfterData = null }) => {
	try {
		let collectionRef = collection(db, collectionName);

		// Tambahkan kondisi filter jika ada
		if (conditions.length > 0) {
			conditions.forEach((condition) => {
				const { field, operator, value } = condition;
				collectionRef = query(collectionRef, where(field, operator, value));
			});
		}

		// Tambahkan pengurutan jika ada
		if (sortBy) {
			const { field, direction } = sortBy;
			collectionRef = query(collectionRef, orderBy(field, direction));
		}

		// Tambahkan batasan jumlah dokumen jika ada
		if (limitValue) {
			collectionRef = query(collectionRef, limit(limitValue));
		}

		if (startAfterData) {
			// console.log(startAfterData)
			// collectionRef = query(collectionRef, startAt(startAfterData));
		}

		const querySnapshot = await getDocs(collectionRef);
		const collectionData = [];
		querySnapshot.forEach((doc) => {
			const docData = doc.data();
			// Lakukan manipulasi data atau operasi lain jika diperlukan
			collectionData.push({ payslipId: doc.id, ...docData });
		});
		return collectionData; // Outputkan data koleksi ke konsol (bisa diganti sesuai kebutuhan)
	} catch (error) {
		console.error(error.message, "Failed to send  error message");
	}
};

export const getCollectionFirebaseV2 = async (collectionName, { conditions = [] }, { sortBy = null }, { limitValue = null }, { startAfterData = null }) => {
	try {
		let collectionRef = collection(db, collectionName);

		// Tambahkan kondisi filter jika ada
		if (conditions.length > 0) {
			conditions.forEach((condition) => {
				const { field, operator, value } = condition;
				collectionRef = query(collectionRef, where(field, operator, value));
			});
		}

		// Tambahkan pengurutan jika ada
		if (sortBy) {
			const { field, direction } = sortBy;
			collectionRef = query(collectionRef, orderBy(field, direction));
		}

		// Tambahkan batasan jumlah dokumen jika ada
		if (limitValue) {
			collectionRef = query(collectionRef, limit(limitValue));
		}

		if (startAfterData) {
			// console.log(startAfterData, "ada startafterdata")
			collectionRef = query(collectionRef, startAfter(startAfterData));
		}

		const querySnapshot = await getDocs(collectionRef);
		const collectionData = [];
		querySnapshot.forEach((doc) => {
			const docData = doc.data();
			// Lakukan manipulasi data atau operasi lain jika diperlukan
			collectionData.push({ id: doc.id, ...docData });
		});
		return collectionData; // Outputkan data koleksi ke konsol (bisa diganti sesuai kebutuhan)
	} catch (error) {
		console.error(error.message, "Failed to send  error message");
	}
};

export const getCollectionFirebaseV4 = async (collectionName, { conditions = [] }, { sortBy = null }, { limitValue = null }, { startAfterData = null }) => {
	try {
		let collectionRef = collection(db, collectionName);

		// Tambahkan kondisi filter jika ada
		if (conditions.length > 0) {
			conditions.forEach((condition) => {
				const { field, operator, value } = condition;
				collectionRef = query(collectionRef, where(field, operator, value));
			});
		}

		// Tambahkan pengurutan jika ada
		if (sortBy) {
			const { field, direction } = sortBy;
			collectionRef = query(collectionRef, orderBy(field, direction));
		}

		// Tambahkan batasan jumlah dokumen jika ada
		if (limitValue) {
			collectionRef = query(collectionRef, limit(limitValue));
		}

		if (startAfterData) {
			// console.log(startAfterData)
			collectionRef = query(collectionRef, startAfter(startAfterData));
		}

		const querySnapshot = await getDocs(collectionRef);
		const collectionData = [];
		querySnapshot.forEach((doc) => {
			const docData = doc.data();
			// Lakukan manipulasi data atau operasi lain jika diperlukan
			collectionData.push({ id: doc.id, ...docData });
		});
		//   console.log(collectionData,'ini data di collectiondata')
		return collectionData; // Outputkan data koleksi ke konsol (bisa diganti sesuai kebutuhan)
	} catch (error) {
		console.error(error.message, "Failed to send  error message");
	}
};

// Example Call :

// const fetchData = async () => {
//   const conditions = [
//     { field: "nama_field_1", operator: "==", value: "nilai_1" },
//     { field: "nama_field_2", operator: ">", value: "nilai_2" },
//   ];
//   const sortBy = { field: "nama_field_sort", direction: "asc" };
//   const limitValue = 10;

//   try {
//     const res = await getCollectionFirebase(
//       "nama_koleksi",
//       conditions,
//       sortBy,
//       limitValue
//     );
//     console.log(res.data, "xx");
//   } catch (error) {
//     console.log(error, "ini error");
//   }
// };

export const getCollectionFirebaseV3 = async (collectionName, { conditions = [] }, { sortBy = null }, { limitValue = null }, { startAfterData = null }) => {
	try {
		let collectionRef = collection(db, collectionName);

		// Tambahkan kondisi filter jika ada
		if (conditions.length > 0) {
			conditions.forEach((condition) => {
				const { field, operator, value } = condition;
				collectionRef = query(collectionRef, where(field, operator, value));
			});
		}

		// Tambahkan pengurutan jika ada
		if (sortBy) {
			const { field, direction } = sortBy;
			collectionRef = query(collectionRef, orderBy(field, direction));
		}

		// Tambahkan batasan jumlah dokumen jika ada
		if (limitValue) {
			collectionRef = query(collectionRef, limit(limitValue));
		}

		if (startAfterData) {
			// console.log(startAfterData)
			// collectionRef = query(collectionRef, startAt(startAfterData));
		}

		const querySnapshot = await getDocs(collectionRef);
		const collectionData = [];
		querySnapshot.forEach((doc) => {
			const docData = doc.data();
			// Lakukan manipulasi data atau operasi lain jika diperlukan
			collectionData.push({ id: doc.id, ...docData });
		});
		return collectionData; // Outputkan data koleksi ke konsol (bisa diganti sesuai kebutuhan)
	} catch (error) {
		console.error(error.message, "Failed to send  error message");
	}
};

//finish

// get Doc with on snapshot

export const getDocWithSnapshotFirebase = (collectionName, docName) => {
	doc(db, collectionName, docName);

	return new Promise((resolve, reject) => {
		onSnapshot(
			collection(db, collectionName),
			(querySnapshot) => {
				querySnapshot.forEach((docSnapshot) => {
					if (docSnapshot.id === docName) {
						if (docSnapshot.exists()) {
							const docData = docSnapshot.data();
							// Lakukan manipulasi data atau operasi lain jika diperlukan
							resolve(docData);
						} else {
							resolve(null);
						}
					}
				});
			},
			(error) => {
				reject(error);
			}
		);

		// Hentikan pemantauan snapshot jika perlu
		// unsubscribe();

		// Contoh cara menggunakan unsubscribe:
		// setTimeout(() => {
		//   unsubscribe();
		//   console.log("Pemantauan snapshot dihentikan.");
		// }, 5000);
	});
};
// Example Call :

// const fetchData = async () => {
//   try {
//     const docData = await getDocWithSnapshotFirebase(collectionName, docName);
//     // Lakukan sesuatu dengan data dokumen yang diperoleh
//     console.log(docData);
//   } catch (error) {
//     // Tangani kesalahan
//     console.log('Terjadi kesalahan:', error);
//   }
// };

// finish

// get collection with onsnapshot

export const getCollectionWithSnapshotFirebase = async (collectionName, conditions = [], sortBy = null) => {
	try {
		let collectionRef = collection(db, collectionName);

		// Tambahkan kondisi filter jika ada
		if (conditions.length > 0) {
			conditions.forEach((condition) => {
				const { field, operator, value } = condition;
				collectionRef = query(collectionRef, where(field, operator, value));
			});
		}

		// Tambahkan pengurutan jika ada
		if (sortBy) {
			const { field, direction } = sortBy;
			collectionRef = query(collectionRef, orderBy(field, direction));
		}

		onSnapshot(collectionRef, (querySnapshot) => {
			const collectionData = [];
			querySnapshot.forEach((doc) => {
				const docData = doc.data();
				// Lakukan manipulasi data atau operasi lain jika diperlukan
				collectionData.push(docData);
			});
			//   console.log(collectionData); // Outputkan data koleksi ke konsol (bisa diganti sesuai kebutuhan)
			return collectionData;
		});
	} catch (error) {
		console.error(error.message, "Failed to send  error message");
	}
};

// Example Call :

// const getDataCollection = async () => {
//   const conditions = [
//     { field: "nama_field_1", operator: "==", value: "nilai_1" },
//     { field: "nama_field_2", operator: ">", value: "nilai_2" },
//   ];
//   const sortBy = { field: "nama_field_sort", direction: "asc" };
//   try {
//     const res = await getCollectionWithSnapshotFirebase(
//       "nama_koleksi",
//       conditions,
//       sortBy
//     );
//     console.log(res.data);
//   } catch (error) {
//     console.log(error, "ini error");
//   }
// };

// finish

// Set Document firebase

export const setDocumentFirebase = async (collectionName, docName, data) => {
	try {
		if (data?.createdAt === undefined) {
			data.createdAt = new Date();
		}
		data.lastUpdated = new Date();

		const docRef = doc(db, collectionName, docName);
		await setDoc(docRef, data, { merge: true });

		// Kembalikan pesan toast yang sesuai (bisa disesuaikan)
		return { message: "Dokumen berhasil disimpan.", data: data };
	} catch (error) {
		console.error(error.message, "Failed to send  error message");
	}
};

//example call :

// const collectionName = 'namaKoleksi';
// const docName = 'namaDokumen';
// const data = {
//   field1: 'Nilai 1',
//   field2: 'Nilai 2',
// };

// try {
//   const result = await setDocumentFirebase(collectionName, docName, data, companyId);
//   console.log(result); // Pesan toast yang berhasil
// } catch (error) {
//   console.log('Terjadi kesalahan:', error);
// }

// finish

// add document firebase

export const addDocumentFirebase = async (collectionName, data) => {

	try {
		data.createdAt = new Date();
		data.lastUpdated = new Date();

		const docRef = await addDoc(collection(db, collectionName), data);

		// Kembalikan ID dokumen yang baru dibuat
		return docRef.id;
	} catch (error) {
		console.error(error.message, "Failed to send  error message");
	}
};

export const addDocumentFirebaseV2 = async (collectionName, data, companyId) => {
	if (!companyId) return "No Company ID";

	try {
		data.createdAt = new Date();
		data.lastUpdated = new Date();
		if (auth.currentUser) data.createdBy = auth.currentUser.uid;
		data.companyId = companyId;

		const docRef = await addDoc(collection(db, collectionName), data);

		// Kembalikan ID dokumen yang baru dibuat
		return docRef.id;
	} catch (error) {
		console.error(error.message, "Failed to send  error message");
	}
};


export const addDocumentFirebaseWithCustomID = async (
	collectionName,
	data,
	nameInsert,
	companyId
) => {
	if (!companyId) return "No Company ID";
	// Mengambil objek pertama dari properti "data" (jika ada)
	// const firstDataObject = data.data.length > 0 ? data.data[0] : {};

	// Menggabungkan semua properti dari objek pertama "data" ke dalam objek utama
	// const mergedData = {
	// 	...data,
	// 	...firstDataObject,
	// 	data: null, // Menghapus properti "data" dari objek utama
	// };

	try {
		// Menambahkan timestamp ke data untuk menunjukkan waktu pembuatan
		data.createdAt = new Date();
		data.companyId = companyId;
		if (auth.currentUser) data.createdBy = auth.currentUser.uid;

		// Membuat ID kustom dengan sisipan nama
		const customId = `${nameInsert}`;

		// Referensi dokumen dengan ID kustom
		const docRef = doc(collection(db, collectionName), customId);

		// Menyimpan dokumen dengan ID tersebut
		await setDoc(docRef, data);

		// Kembalikan ID dokumen yang baru dibuat
		return docRef.id;
	} catch (error) {
		console.log("Terjadi kesalahan:", error);
		throw error;
	}
};

//Example call :

// const collectionName = 'namaKoleksi';
// const data = {
//   field1: 'Nilai 1',
//   field2: 'Nilai 2',
// };

// try {
//   const docID = await addDocumentFirebase(collectionName, data, companyId);
//   console.log('ID Dokumen Baru:', docID);
// } catch (error) {
//   console.log('Terjadi kesalahan:', error);
// }

// finish

export const updateDocumentFirebase = async (collectionName, docName, data) => {
	try {
		if (auth.currentUser) {
			data.lastUpdatedBy = {
				uid: auth.currentUser.uid,
				email: auth.currentUser.email,
			};
		}
		data.lastUpdated = new Date();

		const docRef = doc(db, collectionName, docName);
		await updateDoc(docRef, data);

		// Kembalikan pesan toast yang sesuai (bisa disesuaikan)
		return "Dokumen berhasil diperbarui.";
	} catch (error) {
		console.error(error.message, "Failed to send  error message");
	}
};

export const updateDocumentFirebaseV2 = async (collectionName, docName, data) => {
	try {
		data.lastUpdated = new Date();
		data.lastUpdatedBy = { uid: auth?.currentUser?.uid, email: auth?.currentUser?.email };

		const docRef = doc(db, collectionName, docName);
		await updateDoc(docRef, data);

		// Kembalikan pesan toast yang sesuai (bisa disesuaikan)
		return "Dokumen berhasil diperbarui.";
	} catch (error) {
		console.error(error.message, "Failed to send  error message");
	}
};

//example Call

// const collectionName = 'namaKoleksi';
// const docName = 'namaDokumen';
// const data = {
//   field1: 'Nilai 1 yang diperbarui',
// };

// try {
//   const result = await updateDocumentFirebase(collectionName, docName, data);
//   console.log(result); // Pesan toast yang berhasil
// } catch (error) {
//   console.log('Terjadi kesalahan:', error);
// }

//finish

export const deleteDocumentFirebase = async (collectionName, docName) => {
	try {
		const docRef = doc(db, collectionName, docName);
		await deleteDoc(docRef);

		// Kembalikan pesan toast yang sesuai (bisa disesuaikan)
		return "Dokumen berhasil dihapus.";
	} catch (error) {
		console.error(error.message, "Failed to send  error message");
	}
};

//Example Call

// const collectionName = 'namaKoleksi';
// const docName = 'namaDokumen';

// try {
//   const result = await deleteDocumentFirebase(collectionName, docName);
//   console.log(result); // Pesan toast yang berhasil
// } catch (error) {
//   console.log('Terjadi kesalahan:', error);
// }
//Finish

export const arrayUnionFirebase = async (collectionName, docName, field, values) => {
	try {
		const docRef = doc(db, collectionName, docName);

		const updatedData = {
			[field]: arrayUnion(...values),
		};

		await updateDoc(docRef, updatedData);

		// Kembalikan pesan toast yang sesuai (bisa disesuaikan)
		return "Array berhasil diperbarui dengan nilai ditambahkan.";
	} catch (error) {
		console.error(error.message, "Failed to send  error message");
	}
};

// Example Call

// const collectionName = 'namaKoleksi';
// const docName = 'namaDokumen';
// const field = 'namaField';
// const values = ['nilai1', 'nilai2'];

// try {
//   const result = await arrayUnionFirebase(collectionName, docName, field, values);
//   console.log(result); // Pesan toast yang berhasil
// } catch (error) {
//   console.log('Terjadi kesalahan:', error);
// }

// finish

// Array Remove Firebase

export const arrayRemoveFirebase = async (collectionName, docName, field, values) => {
	try {
		const docRef = doc(db, collectionName, docName);

		const updatedData = {
			[field]: arrayRemove(...values),
		};

		await updateDoc(docRef, updatedData);

		// Kembalikan pesan toast yang sesuai (bisa disesuaikan)
		return "Array berhasil diperbarui dengan nilai dihapus.";
	} catch (error) {
		console.error(error.message, "Failed to send  error message");
	}
};

// Example Call

// const collectionName = 'namaKoleksi';
// const docName = 'namaDokumen';
// const field = 'namaField';
// const values = ['nilai1', 'nilai2'];

// try {
//   const result = await arrayRemoveFirebase(collectionName, docName, field, values);
//   console.log(result); // Pesan toast yang berhasil
// } catch (error) {
//   console.log('Terjadi kesalahan:', error);
// }

// Finish

export const uploadFileFirebase = async (data, stateLoading, stateData, successCallback) => {
	const storageRef = ref(storage, `menu/${auth.currentUser.uid}/${data.name}`);
	const uploadTask = uploadBytesResumable(storageRef, data);

	uploadTask.on(
		"state_changed",
		(snapshot) => {
			const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
			if (progress !== 100) stateLoading(progress);
		},
		(error) => {
			error.message;
		},
		() => {
			getDownloadURL(uploadTask.snapshot.ref).then((downloadURL) => {
				"File available at", downloadURL;

				// Generate thumbnail URL
				const thumbnailURL = downloadURL.replace("/o/", "/o/menu%2FBA5K63d7ViYGzf1BCTBZZa9y6C22%2Fthumbnail%2F");
				const thumbnailURLWithParams = `${thumbnailURL}_200x200.png`;

				const updateData = {
					...data,
					image_url: downloadURL,
					thumbnail_url: thumbnailURLWithParams,
				};
				stateData(updateData);
				successCallback(updateData);
			});
		}
	);
};

export const uploadFileFirebaseV2 = async (
	data,
	// location,
	// setLoading,
	// stateData,
	{ type = null }
) => {
	// only receive image,video and pdf\

	let storageRef;

	if (type !== null) {
		storageRef = ref(storage, `user/${auth.currentUser.uid}/profile/${data?.name ? data?.name : "no_name"}`);
	} else {
		storageRef = ref(storage, `user/${auth.currentUser.uid}/${data?.name ? data?.name : "no_name"}`);
	}

	return new Promise((resolve, reject) => {
		const uploadTask = uploadBytesResumable(storageRef, data);

		uploadTask.on(
			"state_changed",

			(error) => {
				reject(error.message);
			},
			() => {
				getDownloadURL(uploadTask.snapshot.ref).then((downloadURL) => {
					// const oldUrl = downloadURL;
					// const newUrlAfterCompressed = oldUrl;
					const updateData = {
						...data,
						path: `user/${auth.currentUser.uid}/${data?.name ? data?.name : "no name"}`,
						image_url: downloadURL,
					};
					// stateData(updateData);
					resolve(updateData);
				});
			}
		);
	});
};

export const uploadFile = async (title, type, file) => {
	const path = `${type}/${title}`;
	const thumbnailPath = `${type}/${title}_800x800.jpeg`;
	const storageRef = ref(storage, path);

	try {
		await uploadBytes(storageRef, file);

		await getDownloadURL(storageRef);
		const thumbnailURL = `https://firebasestorage.googleapis.com/v0/b/lifetime-design-erp.appspot.com/o/${encodeURIComponent(
			thumbnailPath
		)}?alt=media`;

		const returnData = thumbnailURL;

		return returnData;
	} catch (error) {
		new Error(error.message);
	}
};


export const Upload = async (title, type, image) => {
	console.log("first")
	const path = `${type}/${title}`;
	const storageRef = ref(storage, path);

	return new Promise((resolve, reject) => {
		uploadString(storageRef, image, "data_url")
			.then((snapshot) => {
				getDownloadURL(snapshot.ref).then((downloadURL) => {
					resolve({
						path: path,
						url: downloadURL,
					});
				});
			})
			.catch((error) => reject(console.log(error.message)));
	});
};


export const uploadFileV2 = async (title, type, file) => {
	const path = `${type}/${title}`;
	// const thumbnailPath = `${type}/${title}_800x800`;
	const storageRef = ref(storage, path);

	try {
		await uploadBytes(storageRef, file);

		const originalURL = await getDownloadURL(storageRef);
		// const thumbnailURL = `https://firebasestorage.googleapis.com/v0/b/deoapp-indonesia.appspot.com/o/${encodeURIComponent(
		//   thumbnailPath,
		// )}?alt=media`;

		const returnData = originalURL;
		// {
		//   image_original: originalURL,
		//   image_thumbnail: thumbnailURL,
		// };

		return returnData;
	} catch (error) {
		new Error(error.message);
	}
};

export const deleteFileFirebase = async (fileName, location) => {
	const desertRef = ref(storage, `${location}/${fileName}`);
	deleteObject(desertRef)
		.then(() => {
			// File deleted successfully TOAST
		})
		.catch((error) => {
			new Error(error);
		});
};

export const loginUser = async (email, password, dispatch) => {
	// ** update context state
	dispatch({ type: "REQUEST_LOGIN" });

	try {
		const userCredential = await signInWithEmailAndPassword(auth, email, password);

		// ** update context state
		dispatch({
			type: "LOGIN_SUCCESS",
			payload: {
				user: userCredential,
			},
		});

		// ** update local storage
		Cookies.set("currentUser", JSON.stringify(userCredential));

		// ** send log to slack

		return userCredential;
	} catch (error) {
		// ** update context state
		dispatch({
			type: "LOGIN_ERROR",
			error: "Incorrect email or password",
		});
		const errorMessage = error.message;

		// ** send log to slack

		throw errorMessage;
	}
};

export const logOutUser = async () => {
	// const email = auth.currentUser.email;
	// signOut(auth,)
	//   .then(() => {
	//     localStorage.clear();
	//   },)
	//   .catch((error,) => {
	//   },);
};

export const updateProfileFirebase = async (data) => {
	try {
		// Pastikan alamat email tidak diubah
		if (data.email) {
			console.error("Alamat email tidak dapat diubah melalui fungsi updateProfileFirebase.");
		}

		await updateProfile(auth.currentUser, data);
	} catch (error) {
		new Error(error.message);
	}
};

//Example Call

// const data = {
//   displayName: "Nama Pengguna Baru",
//   photoURL: "https://example.com/photo.jpg",
// };

// try {
//   await updateProfileFirebase(data);
//   console.log("Profil berhasil diperbarui.");
// } catch (error) {
//   console.log("Terjadi kesalahan:", error);
// }

//Finish

export const getCollectionWhereFirebase = async (collectionName, whereKey, operator, whereValue) => {
	const ref = collection(db, collectionName);
	const q = query(ref, where(whereKey, operator, whereValue));
	const querySnapshot = await getDocs(q);
	const data = [];
	querySnapshot.forEach((doc) => {
		const obj = { id: doc.id, ...doc.data() };
		data.push(obj);
	});
	return data;
};

export const UploadBlob = async (file, folder, subFolder, name, setProgress) => {
	// console.log("inside upload");
	if (!file) {
		return "please upload image";
	}

	const storageRef = ref(storage, `${folder}/${subFolder}/${name}`);

	// progress can be paused and resumed. It also exposes progress updates.

	// Receives the storage reference and the file to upload.

	return new Promise((resolve, reject) => {
		//   uploadBytes(storageRef, file)
		uploadBytes(storageRef, file)
			.then((snapshot) => {
				const percent = Math.round((snapshot.bytesTransferred / snapshot.totalBytes) * 100);
				setProgress(percent);
				// update progress
				getDownloadURL(snapshot.ref).then((downloadURL) => {
					resolve({
						percent: percent,
						url: downloadURL,
					});
					// console.log("Uploaded file!");
				});
			})
			.catch((error) => reject(error.message));
	});
};

export const deleteSubcollection = async (subcollectionPath) => {
	try {
		const subcollectionRef = collection(db, subcollectionPath);
		const subcollectionSnapshot = await getDocs(subcollectionRef);

		// Delete each document in the subcollection
		const deletePromises = subcollectionSnapshot.docs.map(async (docSnapshot) => {
			await deleteDoc(doc(db, subcollectionPath, docSnapshot.id));
		});

		// Wait for all documents to be deleted
		await Promise.all(deletePromises);

		return "Subcollection deleted successfully.";
	} catch (error) {
		console.error(error.message);
	}
};

// Utility function to count documents in a Firestore collection based on conditions
export const countDocumentsFirebase = async (collectionName, conditions = []) => {
	try {
		let collectionRef = collection(db, collectionName);

		// Add conditions if any
		if (conditions.length > 0) {
			conditions.forEach((condition) => {
				const { field, operator, value } = condition;
				collectionRef = query(collectionRef, where(field, operator, value));
			});
		}

		const countQuery = await getCountFromServer(collectionRef);
		return countQuery.data().count; // Return the count of documents in the collection
	} catch (error) {
		console.error("Failed to count documents: " + error.message);
	}
};

export const avarageDocumentFirebase = async (collectionName, actual, conditions = []) => {
	try {
		let collectionRef = collection(db, collectionName);

		// Add conditions if any
		if (conditions.length > 0) {
			conditions.forEach((condition) => {
				const { field, operator, value } = condition;
				collectionRef = query(collectionRef, where(field, operator, value));
			});
		}

		const countQuery = await getAggregateFromServer(collectionRef, {
			avarage: average(actual),
		});
		return countQuery.data().avarage; // Return the count of documents in the collection
	} catch (error) {
		throw new Error('Failed to count documents: ' + error.message);
	}
};

export const sumDocumentFirebase = async (collectionName, actual, conditions = []) => {
	try {
		let collectionRef = collection(db, collectionName);

		// Add conditions if any
		if (conditions.length > 0) {
			conditions.forEach((condition) => {
				const { field, operator, value } = condition;
				collectionRef = query(collectionRef, where(field, operator, value));
			});
		}

		const countQuery = await getAggregateFromServer(collectionRef, {
			value: sum(actual),
		});
		return countQuery.data().value; // Return the count of documents in the collection
	} catch (error) {
		throw new Error('Failed to count documents: ' + error.message);
	}
};

export const addArrayDocumentFirebase = async (collectionName, dataArray) => {
	try {
		const batch = writeBatch(db);

		const timestamp = new Date();

		dataArray.forEach((data) => {
			data.createdAt = timestamp;
			data.lastUpdated = timestamp;
			data.createdBy = auth.currentUser.uid;

			const docRef = doc(collection(db, collectionName));
			batch.set(docRef, data);
		});

		await batch.commit();

		return "Documents added successfully";
	} catch (error) {
		console.error(error.message);
	}
};

//Example call :

// const collectionName = 'namaKoleksi';
// const data = {
//   field1: 'Nilai 1',
//   field2: 'Nilai 2',
// };

// try {
//   const docID = await addDocumentFirebase(collectionName, data);
//   console.log('ID Dokumen Baru:', docID);
// } catch (error) {
//   console.log('Terjadi kesalahan:', error);
// }

export const getCollectionCount = async (collectionName, conditions = []) => {
	try {
		let collectionRef = collection(db, collectionName);

		if (conditions.length > 0) {
			conditions.forEach((condition) => {
				const { field, operator, value } = condition;
				collectionRef = query(collectionRef, where(field, operator, value));
			});
		}

		const querySnapshot = await getDocs(collectionRef);
		let totalCount = 0;

		querySnapshot.forEach(() => {
			totalCount++;
		});

		return totalCount;
	} catch (error) {
		console.log("Terjadi kesalahan:", error);
		return 0;
	}
};

// Fungsi untuk menghitung total dari suatu bidang dalam koleksi
export const getCollectionSum = async (
	collectionName,
	field,
	conditions = []
) => {
	try {
		let collectionRef = collection(db, collectionName);

		if (conditions.length > 0) {
			conditions.forEach((condition) => {
				const { field: condField, operator, value } = condition;
				collectionRef = query(collectionRef, where(condField, operator, value));
			});
		}

		const querySnapshot = await getDocs(collectionRef);
		let totalSum = 0;

		querySnapshot.forEach((doc) => {
			const docData = doc.data();
			const fieldValue = docData[field];

			if (typeof fieldValue === "number" || !isNaN(parseFloat(fieldValue))) {
				const numericValue = parseFloat(fieldValue);
				if (!isNaN(numericValue)) {
					totalSum += numericValue;
				}
			} else {
				console.log("Nilai bidang tidak valid:", fieldValue);
			}
		});

		return totalSum;
	} catch (error) {
		console.log("Terjadi kesalahan:", error);
		return 0;
	}
};


export const getCollectionWithOrCondition = async (collectionName, conditions) => {
	// Transform conditions into Firebase OR query
	const orConditions = conditions.map(condition => {
		// Each condition should be an object with { field, operator, value }
		return where(condition.field, condition.operator, condition.value);
	});

	const q = query(
		collection(db, collectionName),
		or(...orConditions)
	);

	const querySnapshot = await getDocs(q);
	return querySnapshot.docs.map(doc => ({
		id: doc.id,
		...doc.data()
	}));
};

export const getCollectionByOrDocIds = async (collectionName, docIds) => {
	// Transform document IDs into array of OR conditions
	const orConditions = docIds.map(docId =>
		where('__name__', '==', docId)
	);

	// Create query with OR conditions
	const q = query(
		collection(db, collectionName),
		or(...orConditions)
	);

	const querySnapshot = await getDocs(q);

	return querySnapshot.docs.map(doc => ({
		id: doc.id,
		...doc.data()
	}));
};

export const UploadWithBytes = async (title, type, file) => {
	const path = `${type}/${title}`;
	const storageRef = ref(storage, path);

	return new Promise((resolve, reject) => {
		uploadBytes(storageRef, file)
			.then((snapshot) => {
				getDownloadURL(snapshot.ref).then((downloadURL) => {
					resolve({
						path: path,
						url: downloadURL,
					});
				});
			})
			.catch((error) => reject(error.message));
	});
};

export const deleteStorageItem = async (path) => {
	const storageRef = ref(storage, path);

	return new Promise((resolve, reject) => {
		deleteObject(storageRef)
			.then(() => {
				resolve("Deleted a blob or file!");
			})
			.catch((error) => reject(error.message));
	});
};


export const updateArrayObjectById = async (
	collectionName,
	docId,
	field,
	matchConditions = {},  // contoh: { user_id, type, label_allowance }
	updatedFields = {}     // contoh: { amount: 200000 }
) => {
	try {
		const docRef = doc(db, collectionName, docId);
		const docSnap = await getDoc(docRef);

		if (!docSnap.exists()) throw new Error("Dokumen tidak ditemukan");

		const data = docSnap.data();
		const array = data[field];

		if (!Array.isArray(array)) throw new Error(`Field '${field}' bukan array`);

		const updatedArray = array.map(item => {
			const isMatch = Object.entries(matchConditions).every(
				([key, value]) => item[key] === value
			);

			if (isMatch) {
				return { ...item, ...updatedFields };
			}
			return item;
		});

		await updateDoc(docRef, { [field]: updatedArray });

		return "Item array berhasil diperbarui.";
	} catch (error) {
		console.error("Gagal update item:", error.message);
		throw new Error("Gagal update array object.");
	}
};

export const getDocumentsFirebaseWithChunks = async (collectionName, field, values) => {
	const chunkArray = (arr, size) => {
		const chunks = [];
		for (let i = 0; i < arr.length; i += size) {
			chunks.push(arr.slice(i, i + size));
		}
		return chunks;
	};

	const chunks = chunkArray(values, 30);

	const allResults = await Promise.all(
		chunks.map((chunkValues) => {
			const conditions = [
				{
					field: field,
					operator: 'in',
					value: chunkValues,
				},
			];
			return getCollectionFirebase(collectionName, conditions);
		})
	);

	return allResults.flat();
};


export async function getDataChunkFirebase(collectionName, field, departementIds, extraConditions = []) {
	const MAX_IN = 30;
	// 1. Pecah array per 30
	const chunks = [];
	for (let i = 0; i < departementIds.length; i += MAX_IN) {
		chunks.push(departementIds.slice(i, i + MAX_IN));
	}

	// 2. Jalankan kueri paralel per chunk
	const snapshots = await Promise.all(
		chunks.map(ids => {
			// susun kembali query dasar + kondisi tambahan
			let q = query(
				collection(db, collectionName),
				where(field, 'in', ids),
				// tambahkan kondisi lain (jika ada)
				...extraConditions.map(c =>
					where(c.field, c.operator, c.value)
				)
			);
			return getDocs(q);
		})
	);

	// 3. Gabung & deduplikasi (pakai Map agar O(1))
	const merged = new Map();
	snapshots.forEach(snap =>
		snap.forEach(doc =>
			merged.set(doc.id, { id: doc.id, ...doc.data() })
		)
	);

	return [...merged.values()];
}
// finish