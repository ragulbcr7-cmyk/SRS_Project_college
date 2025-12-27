import React, { useState } from 'react'
import { useParams, useHistory } from 'react-router-dom'
import { useSubscription } from '../context/SubscriptionContext'

const SubscriptionStatus = () => {
  const { id } = useParams()
  const history = useHistory()
  const { getsubscription, updatesubscription } = useSubscription()
  const sub = getsubscription(id)
  const [status, setstatus] = useState(sub ? sub.status : 'Active')

  if (!sub) {
    return <h2>Subscription not found!</h2>
  }

  const update = () => {
    updatesubscription(id, status)
    history.push(`/subscription/${id}`)
  }

  return (
    <div>
      <select value={status} onChange={e => setstatus(e.target.value)}>
        <option>Active</option>
        <option>Paused</option>
        <option>Cancelled</option>
      </select>
      <button onClick={update}>Update Status</button>
    </div>
  )
}

export default SubscriptionStatus
