import PostList from "../components/PostList";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import posts from "../data/posts";
import Post from "./Post";

function Home(){
    return (
        <>
            <Header title="Meu Blog" />
            <PostList posts={posts}  />
            <Footer text="Direitos reservados" />
        </>
    );
}

export default Home;