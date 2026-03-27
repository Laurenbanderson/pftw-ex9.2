import { useState } from 'react'
import './App.css'
import { useForm } from 'react-hook-form'

function App() {
  const {register, handleSubmit, formState: { errors}} =useForm();
  const [formData, setFormData] = useState(null);

  return (
    <>
    <div className="form">
      <h1>Alpaca Fan Club Registration</h1>
      <form onSubmit={handleSubmit((data) => {
        console.log(data);
        setFormData(data);
      })}>
      <div className="row">

        <label htmlFor="firstName">First Name:</label>
        <input type="text" id="firstName" {...register("firstName", {required: true})} placeholder="John" />
        {errors.firstName && (<p class="error">You need to input your first name</p>)}

      <label htmlFor="lastName">Last Name:</label>
        <input type="text" id="lastName" {...register("lastName", {required: true})} placeholder="Smith" />
        {errors.lastName && (<p className="error">You need to input your last name</p>)}

      </div>
      <div className="row">
      <label htmlFor="address">Street address:</label>
        <input type="text" id="address" {...register("address")} placeholder="123 Street" />

      <label htmlFor="state">State:</label>
        <select id="state" {...register("state")}>
        <option value="AL">Alabama</option>
        <option value="AK">Alaska</option>
        <option value="AZ">Arizona</option>
        <option value="CA">California</option>
        <option value="CO">Colorado</option>
        <option value="CT">Connecticut</option>
        <option value="DE">Delaware</option>
        <option value="FL">Florida</option>
        <option value="GA">Georgia</option>
        <option value="HI">Hawaii</option>
        <option value="ID">Idaho</option>
        <option value="IL">Illinois</option>
        <option value="IN">Indiana</option>
        <option value="IA">Iowa</option>
        <option value="KS">Kansas</option>
        <option value="KY">Kentucky</option>
        <option value="LA">Louisiana</option>
        <option value="ME">Maine</option>
        <option value="MD">Maryland</option>
        <option value="MA">Massachusetts</option>
        <option value="MI">Michigan</option>
        <option value="MN">Minnesota</option>
        <option value="MS">Mississippi</option>
        <option value="MO">Missouri</option>
        <option value="MT">Montana</option>
        <option value="NE">Nebraska</option>
        <option value="NV">Nevada</option>
        <option value="NH">New Hampshire</option>
        <option value="NH">New Jersey</option>
        <option value="NM">New Mexico</option>
        <option value="NY">New York</option>
        <option value="NC">North Carolina</option>
        <option value="ND">North Dakota</option>
        <option value="OH">Ohio</option>
        <option value="OK">Oklahoma</option>
        <option value="OR">Oregon</option>
        <option value="PA">Pennsylvania</option>
        <option value="RI">Rhode Island</option>
        <option value="SC">South Carolina</option>
        <option value="SD">South Dakota</option>
        <option value="TN">Tennessee</option>
        <option value="TX">Texas</option>
        <option value="VT">Vermont</option>
        <option value="VA">Virginia</option>
        <option value="WA">Washington</option>
        <option value="WV">West Virginia</option>
        <option value="WI">Wisconsin</option>
        <option value="WY">Wyoming</option>
        </select>
      </div>
      <div className="row">
      <label htmlFor="zip">Zip Code:</label>
        <input type="text" id="zip" {...register("zip", {minLength: 5})} placeholder="12345" />
        {errors.zip && (<p className="errorZip">Submit a five digit zip code</p>)}

      <label htmlFor="country">Country:</label>
        <input type="text" id="country" {...register("country")} placeholder="Country" />
      </div>
        <p>Favorite Alpaca Colors:</p>
        <label className="white">
        <input type="checkbox" value="White" {...register("alpaca")} />
        White
        </label>
        <label className="brown">
        <input type="checkbox" value="Brown" {...register("alpaca")} />
        Brown
        </label>
        <label className="tan">
        <input type="checkbox" value="Tan" {...register("alpaca")} />
        Tan
        </label>
        <label  className="pink">
        <input type="checkbox" value="Pink" {...register("alpaca")} />
        Pink
        </label>
        <label className="green">
        <input type="checkbox" value="Green" {...register("alpaca")} />
        Green
        </label>

        <div className="submitButton">
        <input type="submit" />
        </div>
      </form> 
      </div>

      {formData && (
        <div className="finishedForm">
          <h3>Submitted Form:</h3>
          <div className="row">
          <p><strong>First Name:</strong> {formData.firstName}</p>
          <p><strong>Last Name:</strong> {formData.lastName}</p>
          </div>
          <div className="row">
          <p><strong>Street Address:</strong> {formData.address}</p>
          <p><strong>State:</strong> {formData.state}</p>
          </div>
          <div className="row">
          <p><strong>Zip Code:</strong> {formData.zip}</p>
          <p><strong>Country/Province:</strong> {formData.country}</p>
          </div>
          <p><strong>Alpaca Colors:</strong> {formData.alpaca?.join(", ")}</p>
        </div>
      )}
    </>
  )
}

export default App
