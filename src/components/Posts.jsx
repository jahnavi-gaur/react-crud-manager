import React, { useEffect, useState } from 'react'
import { deletePost, getPost } from '../api/PostApi'
import Form from './Form'

const Posts = () => {

    const [data, setData] = useState([])
    const [updateDataApi,setUpdateDataApi] = useState({})

    useEffect(() => {
        getPostData()
    }, [])

    const getPostData = async () => {
        const res = await getPost()
        console.log(res.data)
        setData(res.data)
    }

    async function hadndleDelete(id){
        try{
            const res = await deletePost(id)
            if(res.status === 200){
                const newUpdatedPosts = data.filter((curPost)=>{ return curPost.id != id})
                setData(newUpdatedPosts)
            }
            else{
                throw new error(res.status)
            }
        }
        catch(err){
            console.error(err);

        }
    }

    const handleUpdatePost = (curElem)=>{
        setUpdateDataApi(curElem)
    }

    return (
        <>
        <section className='section-form'>
            <Form data={data} setData={setData} updateDataApi={updateDataApi} setUpdateDataApi={setUpdateDataApi}/>
        </section>
        <section className='section-post'>
        <ol>
            {
                data.map((curElem)=>{
                    const {id, body, title} = curElem
                    return(
                        <li key={id}>
                            <p>Title: {title}</p>
                            <p>Body: {body}</p>
                            <button onClick={()=>handleUpdatePost(curElem)}>Edit</button>
                            <button className='btn-delete' onClick={()=>hadndleDelete(id)}>Delete</button>
                        </li>
                    )
                })
            }
        </ol>
        </section>
        </>
    )
}

export default Posts
