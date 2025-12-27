import React, { createContext, useContext, useState } from 'react'

const SubscriptionContext = createContext()

export const SubscriptionProvider = ({ children }) => {
  const [subscriptions, setsubscriptions] = useState([])

  const addsubscription = (sub) => {
    setsubscriptions([...subscriptions, { ...sub, id: Date.now().toString() }])
  }

  const updatesubscription = (id, status) => {
    setsubscriptions(
      subscriptions.map(s =>
        s.id === id ? { ...s, status } : s
      )
    )
  }

  const getsubscription = (id) => {
    return subscriptions.find(s => s.id === id)
  }

  return (
    <SubscriptionContext.Provider
      value={{ subscriptions, addsubscription, updatesubscription, getsubscription }}
    >
      {children}
    </SubscriptionContext.Provider>
  )
}

export const useSubscription = () => useContext(SubscriptionContext)
