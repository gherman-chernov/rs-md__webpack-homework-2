import { useLoaderData } from "react-router";

export function Stats() {
  const user = useLoaderData();

  return (
    <section>
      <fieldset>
        <legend>Profile</legend>
        <div>
          <label>Name: </label>
          {user.name}
        </div>
        <div>
          <label>Email: </label>
          {user.email}
        </div>
        {user.address && (
          <fieldset>
            <legend className="sublegend">Address</legend>
            <div>
              <label>Street: </label>
              {user.address.street}
            </div>
            <div>
              <label>Suite: </label>
              {user.address.suite}
            </div>
            <div>
              <label>City: </label>
              {user.address.city}
            </div>
            <div>
              <label>Zipcode: </label>
              {user.address.zipcode}
            </div>
          </fieldset>
        )}
        <div>
          <label>Phone: </label>
          {user.phone}
        </div>
        <div>
          <label>Website: </label>
          {user.website}
        </div>
        {user.company && (
          <fieldset>
            <legend className="sublegend">Company</legend>
            <div>
              <label>Name: </label>
              {user.company.name}
            </div>
            <div>
              <label>Catch Phrase: </label>
              {user.company.catchPhrase}
            </div>
            <div>
              <label>BS: </label>
              {user.company.bs}
            </div>
          </fieldset>
        )}
      </fieldset>
    </section>
  );
}
