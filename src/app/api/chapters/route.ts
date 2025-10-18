import { NextRequest, NextResponse } from 'next/server'
import { blogService } from '@/lib/firebaseService'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const volume = searchParams.get('volume')
    
    let chapters
    if (volume && volume !== 'all') {
      chapters = await blogService.getPostsByVolume(volume)
    } else {
      chapters = await blogService.getPublishedPosts()
    }
    
    return NextResponse.json(chapters)
  } catch (error) {
    console.error('Error fetching chapters:', error)
    return NextResponse.json(
      { error: 'Failed to fetch chapters' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // 这里可以添加身份验证逻辑
    // if (!isAuthenticated(request)) {
    //   return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    // }
    
    const chapterId = await blogService.createPost(body)
    
    return NextResponse.json({ id: chapterId }, { status: 201 })
  } catch (error) {
    console.error('Error creating chapter:', error)
    return NextResponse.json(
      { error: 'Failed to create chapter' },
      { status: 500 }
    )
  }
}

