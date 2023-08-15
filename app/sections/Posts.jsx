'use client'
import React, { useRef } from 'react'
import Container from 'a/components/ui/containers/Container'
import Image from 'next/image'
import SectionTitle from 'a/components/ui/containers/section/SectionTitle'
import Grid from 'a/components/ui/containers/Grid'
import { posts } from 'a/libs/data'
import PostCard from 'a/components/ui/card/PostCard'
import { HiArrowLeft, HiArrowRight } from 'react-icons/hi'
import useElementPosition from 'a/common/window/useElementPosition'

function Posts() {
  const postsRef = useRef(null)
  useElementPosition(postsRef, { globalName: 'posts' })
  return (
    <section ref={postsRef} id='section-posts' className='text-center'>
        <Container>
         <SectionTitle>
            <h2>МЭДЭЭ <span className='text-green-lighter'>МЭДЭЭЛЭЛ</span></h2>
         </SectionTitle>
          <Grid  className="gap-10">
            { posts.map( (post, idx) => (
                  <PostCard key={ 'post-' + idx } {...post} />
              ))}
          </Grid>
          <div className='flex justify-between items-center'>
            <button className='disabled'><HiArrowLeft />Дараах</button>
            <button>Өмнөх<HiArrowRight /></button>
          </div>
        </Container>  
      </section>
  )
}

export default Posts