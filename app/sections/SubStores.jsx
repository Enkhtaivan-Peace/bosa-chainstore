'use client'
import React, { useRef } from 'react'
import Container from 'a/components/ui/containers/Container'
import SectionTitle from 'a/components/ui/containers/section/SectionTitle'
import Grid from 'a/components/ui/containers/Grid'
import StoreCard from 'a/components/ui/card/StoreCard'
import { subStores } from 'a/libs/data'
import useElementPosition from 'a/common/window/useElementPosition'
import useStoreRef from 'a/common/window/useStoreRefs'

function SubStores() {
  const subStoresRef = useRef(null)
  useElementPosition(subStoresRef, { globalName: 'subStores' })
  useStoreRef(subStoresRef, { globalName: 'subStoresRef' })
  return (
    <section ref={subStoresRef} id='section-sub-stores' className='mb-10'>
        <Container>
          <SectionTitle>
              <h2>САЛБАР <span className='text-green-lighter'>ДЭЛГҮҮРҮҮД</span></h2>
          </SectionTitle>
          <Grid className='gap-2'>
            {
              subStores.map(( store, idx ) => (
                <StoreCard key={'bosa-store-' + idx} { ...store} />
              ))
            }
          </Grid>
        </Container>
    </section>
  )
}

export default SubStores