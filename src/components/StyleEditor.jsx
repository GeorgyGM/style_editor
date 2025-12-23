import { useState } from 'react'

const StyleEditor = ()=>{
    const [text, setText] = useState('Пример текста');
    const [textColor, setTextColor] = useState('#000000');
    const [fontSize, setFontSize] = useState(16);
    const [isBold, setIsBold] = useState(false);

    const handleTextChange = (event) =>{
        setText(event.target.value)
    }
    const handleColorChange = (event) =>{
        setTextColor(event.target.value)
    }
    const handleFontSizeChange = (event) =>{
        setFontSize(event.target.value)
    }
    const handleIsBoldChange = (event) =>{
        setIsBold(event.target.value)
    }
    return (
        <>
        <div className="controls">
          <label for="text">Текст</label>
          <input type="text" value = {text} onChange = {handleTextChange} id = "text"/>
          <label for="color">Цвет текста</label>
          <input type="color" value = {textColor} onChange = {handleColorChange} id = "color"/>
          <label for="range">Размер шрифта</label>
          <input type="range" min = "12" max = "48" value = {fontSize} onChange = {handleFontSizeChange} id = "range"/>
          <label for="checkbox">Жирный шрифт</label>
          <input type="checkbox" value = {isBold} onChange = {handleIsBoldChange} id = "checkbox"/>
        </div>
        <div className="preview">
          <p>Здесь будет ваш стилизованный текст</p>
        </div>
        </>
    )
}

export default StyleEditor