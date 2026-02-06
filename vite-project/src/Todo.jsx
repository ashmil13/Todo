
import React, { useState } from "react";
import { v4 as uuidv4 } from 'uuid';

export const Todo = () => {
    const [data, setData] = useState([]);
    const [input, setInput] = useState("");
    const [editInput, setEditinput] = useState("");
    const [editId, setEditId] = useState(null); 
    const [tempData, setTempdata] = useState([]); 


    const onHandleChanging = (e) => setInput(e.target.value);

   
    const HandleAdd = () => {
        if (!input.trim()) return;
        const newItem = { tittle: input, isCom: false, id: uuidv4() };
        const updatedList = [...data, newItem];
        setData(updatedList);
        setTempdata(updatedList);
        setInput("");
    };


    const Dlt = (id) => {
        const filtered = tempData.filter((item) => item.id !== id);
        setData(filtered);
        setTempdata(filtered);
    };

  
    const Com = (id) => {
        const updated = tempData.map((item) =>
            item.id === id ? { ...item, isCom: !item.isCom } : item
        );
        setData(updated);
        setTempdata(updated);
    };

 
    const Edt = (id) => {
        const itemToEdit = tempData.find((item) => item.id === id);
        setEditinput(itemToEdit.tittle);
        setEditId(id);
    };


    const sub = () => {
        const updated = tempData.map((item) =>
            item.id === editId ? { ...item, tittle: editInput } : item
        );
        setData(updated);
        setTempdata(updated);
        setEditinput("");
        setEditId(null);
    };


    const All = () => setData(tempData);
    const Pending = () => setData(tempData.filter((val) => !val.isCom));
    const Completed = () => setData(tempData.filter((val) => val.isCom));

    return (
        <div className="bx-content">
            <div className="content">
                <input className="inp" type="text" value={input} onChange={onHandleChanging} placeholder="" />
                <button className="bbn" onClick={HandleAdd}>ok</button>

                {editId !== null && (
                    <div style={{ marginTop: "10px" }}>
                        <input type="text" className="inp" value={editInput} onChange={(e) => setEditinput(e.target.value)} />
                        <button className="bbn" onClick={sub}>Submit</button>
                    </div>
                )}
            </div>

            <hr />

            <div className="filters">
                <button className="bbn" onClick={All}>All</button>
                <button className="bbn" onClick={Pending}>Pending</button>
                <button className="bbn" onClick={Completed}>Completed</button>
            </div>

            <div className="list-container">
                {data.map((value) => (
                    <div className="vot" key={value.id}> 
                        <div className="list-items">
                            <span>{value.isCom ? <del>{value.tittle}</del> : value.tittle}</span>
                        </div>
                        <div className="actions">
                            <button className="dbn" onClick={() => Dlt(value.id)}>delete</button>
                            
                       
                            {editId !== value.id && (
                                <button className="dbn" onClick={() => Com(value.id)}>
                                    {value.isCom ? "Completed" : "Complete"}
                                </button>
                            )}

                            {!value.isCom && (
                                <button className="dbn" onClick={() => Edt(value.id)}>edit</button>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};