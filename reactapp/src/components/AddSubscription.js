import React, { useState } from 'react'
import { useHistory } from 'react-router-dom'
import { useSubscription } from '../context/SubscriptionContext'

const AddSubscription = () => {
  const [name, setname] = useState('')
  const [price, setprice] = useState('')
  const [status, setstatus] = useState('Active')
  const { addsubscription } = useSubscription()
  const history = useHistory()

  const submit = () => {
    addsubscription({ name, price, status })
    history.push('/')
  }

  return (
    <div>
      <h2>Add New Subscription</h2>
      <input
        placeholder="Subscription Name"
        value={name}
        onChange={e => setname(e.target.value)}
      />
      <input
        placeholder="Price"
        value={price}
        onChange={e => setprice(e.target.value)}
      />
      <select value={status} onChange={e => setstatus(e.target.value)}>
        <option>Active</option>
        <option>Paused</option>
        <option>Cancelled</option>
      </select>
      <button onClick={submit}>Add Subscription</button>
    </div>
  )
}

export default AddSubscription
