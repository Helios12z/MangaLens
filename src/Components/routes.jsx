import React, { Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import TranslatePage from './TranslatePage'
import { Home } from './Home'
import SignIn from './signin'
import Login from './login'
import Addnewnovel from './Addnewnovel'
import Addnewvolume from './Addnewvolume'
import Deletevolumeornovel from './Deletevolumeornovel'
import Pagenotfound from './Pagenotfound'
import Detail from './Detail'
import Partdetail from './Partdetail'
import Account from './Account'
import UpdateNovel from './UpdateNovel'
import UpdateVolume from './UpdateVolume'
const Privacy = React.lazy(() => import("./Privacy"))

export default function RoutesDefine() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Routes>
        <Route path='/' element={<TranslatePage />}></Route>
        <Route path='/translate' element={<TranslatePage />}></Route>
        <Route path='/library' element={<Home />}></Route>
        <Route path='signin' element={<SignIn />}></Route>
        <Route path='login' element={<Login />}></Route>
        <Route path='add-new-novel' element={<Addnewnovel />}></Route>
        <Route path='add-new-volume' element={<Addnewvolume />}></Route>
        <Route path='delete' element={<Deletevolumeornovel />}></Route>
        <Route path='*' element={<Pagenotfound />}></Route>
        <Route path='privacy' element={<Privacy />}></Route>
        <Route path='/detail/:title' element={<Detail />}></Route>
        <Route path='/detail/:title/:part' element={<Partdetail />}>
          <Route path=':volid' element={<UpdateVolume />}></Route>
        </Route>
        <Route path='account' element={<Account />}></Route>
        <Route path='/edit/:novelid' element={<UpdateNovel />}></Route>
      </Routes>
    </Suspense>
  )
}
