import axiosService from "../api/axiosService";


// authentication 

export const getAllUsersAPI = async () => {
    return await axiosService('GET', '/users');
};

export const registerUserAPI = async (userData) => {
    return await axiosService('POST', '/users', userData)
}

// products 

export const addBeautyProductAPI = async (reqBody) => {
    return await axiosService('POST', '/beautyProducts', reqBody)
}
export const getBeautyProductsAPI = async () => {
    return await axiosService('GET', '/beautyProducts');
}

export const uploadImageAPI = async (image) => {
  const formData = new FormData()

  formData.append("file", image)
  formData.append("upload_preset", "essenza_products")

  const response = await fetch(
    'https://api.cloudinary.com/v1_1/f0kqcipr/image/upload',
    {
      method: "POST",
      body: formData
    }
  )

  const result = await response.json()
  return result
}

export const deleteBeautyProductAPI = async (id) => {
    return await axiosService('DELETE', `/beautyProducts/${id}`)
}

export const updateBeautyProductAPI = async (id, reqBody) => {
    return await axiosService('PUT', `/beautyProducts/${id}`, reqBody)
}

// outfits 

export const addOutfitAPI = async (reqBody) => {
  return await axiosService('POST', '/outfits', reqBody)
}

export const getOutfitsAPI = async () => {
  return await axiosService('GET', '/outfits')
}

export const deleteOutfitAPI = async (id) => {
  return await axiosService('DELETE', `/outfits/${id}`)
}

// accessories

export const addAccessoriesAPI = async (reqBody) => {
    return await axiosService('POST', '/accessories', reqBody)
}
export const getAccessoriesAPI = async () => {
    return await axiosService('GET', '/accessories');
}

export const deleteAccessoriesAPI = async (id) => {
    return await axiosService('DELETE', `/accessories/${id}`)
}

export const updateAccessoriesAPI = async (id, reqBody) => {
    return await axiosService('PUT', `/accessories/${id}`, reqBody)
}