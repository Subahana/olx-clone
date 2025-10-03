import React, { useEffect, useState } from 'react'
import Navbar from '../Navbar/Navbar'
import Login from '../Modal/Login'
import Sell from '../Modal/Sell';
import Cards from '../Cards/Cards';
import { ItemsContext } from '../Context/Items';
import { fetchFromFirestore } from '../Firebase/Firebase';

function Home() {
    const [openModal,setModal] = useState(false);
    const [openModalSell,setModalSell] = useState(false);
    const  toggleModal = ()=>{
        setModal(!openModal)
    }
    const toggleModalSell =() =>{
        setModalSell(!openModalSell)
    }
    const itemsCtx = ItemsContext();
  useEffect(()=>{

    const getItems = async ()=>{
      const datas = await fetchFromFirestore();
      itemsCtx ?.setItems(datas); // Fetch and set items in context
    }
    getItems();
  },[itemsCtx])
  useEffect(() =>{
    console.log('Updates Items:',itemsCtx.items);
  },[itemsCtx.items])
  return (
    <div>
        <Navbar toggleModal={toggleModal} toggleModalSell={toggleModalSell}/>
        <Login toggleModal={toggleModal} status ={openModal}/>
        <Sell setItems={(itemsCtx).setItems} toggleModalSell={toggleModalSell} status ={openModalSell}/>
        <Cards items = {(itemsCtx).items  || []}/>
    </div>
  )
}

export default Home
