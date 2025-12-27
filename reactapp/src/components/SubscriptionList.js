import React from 'react'
import { Link } from 'react-router-dom'
import { useSubscription } from '../context/SubscriptionContext'

const SubscriptionList = () => {
  const { subscriptions } = useSubscription()

  return (
    <div>
      <h1>Subscription List</h1>
      <ul>
        {subscriptions.map(s => (
          <li key={s.id}>
            <Link to={`/subscription/${s.id}`}>{s.name}</Link>{' '}
            Status: {s.status}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default SubscriptionList
