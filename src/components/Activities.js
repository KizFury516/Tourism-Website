function Activities({ activities, addToCart }) {
  return (
    <section className="activities">
      <h2>Tourist Activities</h2>
      <div className="activities-list">
        {activities.map((activity, index) => (
          <div key={index} className="activity-card">
            <h3>{activity.name} - {activity.price === 0 ? "Free" : `€${activity.price}`}</h3>
            <p>{activity.description}</p>
            {activity.image && (
              <img src={activity.image} alt={activity.name} className="activity-image" />
            )}
            <div className="activity-button">
              <button onClick={() => addToCart(activity)}>Add</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Activities;
