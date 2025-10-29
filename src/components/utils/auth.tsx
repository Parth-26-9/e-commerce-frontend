export const authUtils = {
    setToken:(token:string) => {
        localStorage.setItem('accessToken',token)
    },

    getToken:()=>{
        return localStorage.getItem('accessToken')
    },

    logout:()=>{
        localStorage.removeItem('accessToken')
    }

    
}