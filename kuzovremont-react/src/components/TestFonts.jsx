import React from 'react'

const TestFonts = () => {
  return (
    <div style={{ padding: '20px', backgroundColor: '#f5f5f5' }}>
      <h1>Тест шрифтов GT Estipro Display</h1>
      
      <div style={{ margin: '20px 0' }}>
        <p className="font-thin">Тонкий шрифт (Weight: 100) font-thin</p>
        <p className="font-light">Легкий шрифт (Weight: 300) font-light</p>
        <p className="font-regular">Обычный шрифт (Weight: 400) font-regular</p>
        <p className="font-medium">Средний шрифт (Weight: 500) font-medium</p>
        <p className="font-bold">Жирный шрифт (Weight: 700) font-bold</p>
        <p className="font-ultrabold">Ультражирный шрифт (Weight: 900) font-ultrabold</p>
      </div>

      <div style={{ margin: '20px 0' }}>
        <p className="font-gotham">Gotham Pro шрифт font-gotham</p>
        <p className="font-sf-pro">SF Pro Display шрифт font-sf-pro</p>
      </div>

      <div style={{ margin: '20px 0', fontFamily: 'Arial' }}>
        <p>Этот текст Arial для сравнения</p>
      </div>
    </div>
  )
}

export default TestFonts