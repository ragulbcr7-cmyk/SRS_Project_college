import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { useSubscription } from '../context/SubscriptionContext'

const SubscriptionDetails = () => {
  const { id } = useParams()
  const { getsubscription } = useSubscription()
  const sub = getsubscription(id)

  if (!sub) {
    return <h2>Subscription not found!</h2>
  }

  return (
    <div>
      <h2>{sub.name}</h2>
      <p>Price: {sub.price}</p>
      <p>Status: {sub.status}</p>

      <Link to={`/subscription-status/${id}`}>
        Update Subscription Status
      </Link>
      <br />
      <Link to="/">Back to Subscription List</Link>
    </div>
  )
}

export default SubscriptionDetails
