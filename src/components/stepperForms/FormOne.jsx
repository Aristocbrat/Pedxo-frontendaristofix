import dropdownarrow from '../../assets/svg/dropdownarrow.svg'
import useGetCountries from '../../features/countriesandstates/useGetCountries'
import { useState, useEffect } from 'react'
import useGetStates from '../../features/countriesandstates/useGetStates'
import { useQueryClient } from '@tanstack/react-query'
import Button from '../Button'
import usePersonalInfoContract from '../../features/contracts/usePersonalInfoContract'
import CustomForm from '../../ui/CustomForm'
import CustomInput from '../../ui/CustomInput'

const FormOne = ({ formProps, nextStep, savedState, contractType }) => {
  const { countries, isLoading } = useGetCountries()
  const [hasChanges, setHasChanges] = useState(false)

  const selectedIso = savedState
    ? countries?.find((el) => el.name === savedState.country)?.iso2
    : null
  const [selectedCountry, setSelectedCountry] = useState(selectedIso || '')
  const { states, isLoading: loadingStates } = useGetStates(selectedCountry)
  const queryClient = useQueryClient()
  const { postForm, isLoading: sendingForm } = usePersonalInfoContract()

  // Check for changes between current values and initial values
  useEffect(() => {
    const changesDetected = Object.keys(formProps.initialValues).some(
      (key) => formProps.values[key] !== formProps.initialValues[key]
    )
    setHasChanges(changesDetected)
  }, [formProps.values, formProps.initialValues])

  const handleCountryChange = (e) => {
    const selectedIso = e.target.value
    const selected = countries?.find((c) => c.iso2 === selectedIso)
    if (selected) {
      formProps.setFieldValue('country', selected.name)
      queryClient.invalidateQueries(['states'])
      setSelectedCountry(selectedIso)
    } else {
      setSelectedCountry('')
    }
  }

  return (
    <div className='flex flex-col gap-5'>
      <div className='text-lg font-semibold leading-normal xl:text-2xl xl:mb-[18px]'>
        Personal Information
      </div>

      <CustomForm onSubmit={formProps.handleSubmit}>
        <CustomInput
          label='Client Name'
          type='text'
          name='clientName'
          id='clientName'
          placeholder='John Doe'
          disabled={formProps.isSubmitting || sendingForm}
          error={Boolean(formProps.errors.clientName && formProps.touched.clientName)}
          errorMessage={formProps.errors.clientName}
          onBlur={formProps.handleBlur}
          value={formProps.values.clientName}
          onChange={formProps.handleChange}
          required={true}
        />

        <CustomInput
          label='Email'
          type='email'
          name='email'
          disabled={formProps.isSubmitting || sendingForm}
          id='email'
          placeholder='John@gmail.com'
          error={Boolean(formProps.errors.email && formProps.touched.email)}
          errorMessage={formProps.errors.email}
          onBlur={formProps.handleBlur}
          value={formProps.values.email}
          onChange={formProps.handleChange}
          required={true}
        />

        {/* Country Dropdown */}
        <div className='flex flex-col w-full gap-1 xl:gap-4'>
          <div className='flex items-center gap-3'>
            <label htmlFor='country' className='text-sm font-semibold leading-normal'>
              Country <span className='text-red-500'>*</span>
            </label>
            {formProps.errors.country && (
              <p className='text-sm text-red-500 italic'>{formProps.errors.country}</p>
            )}
          </div>
          <div className='relative'>
            <select
              name='country'
              id='country'
              disabled={isLoading || formProps.isSubmitting || sendingForm}
              onChange={handleCountryChange}
              value={
                countries?.find((c) => c.name === formProps.values.country)?.iso2 || ''
              }
              className='appearance-none w-full disabled:ring-gray-300 bg-transparent ring-1 ring-[#00000033] outline-none rounded-lg p-3 text-sm'
            >
              <option value=''>
                {isLoading ? 'Loading Countries...' : 'Select Country'}
              </option>
              {countries?.map((country) => (
                <option key={country.id} value={country.iso2}>
                  {country.name}
                </option>
              ))}
            </select>
            <div className='absolute top-[50%] right-4 transform -translate-y-1/2 pointer-events-none text-blue-600 text-2xl'>
              <img src={dropdownarrow} alt='' />
            </div>
          </div>
        </div>

        {/* State Dropdown */}
        <div className='flex flex-col w-full gap-1 xl:gap-4'>
          <label htmlFor='state' className='text-sm font-semibold leading-normal'>
            Region/Province/State
          </label>
          <div className='relative'>
            <select
              name='state'
              disabled={
                loadingStates ||
                !formProps.values.country ||
                formProps.isSubmitting ||
                sendingForm ||
                !selectedCountry
              }
              id='state'
              onChange={(e) => formProps.setFieldValue('state', e.target.value)}
              value={formProps.values.state}
              className='appearance-none w-full disabled:ring-gray-300 bg-transparent ring-1 ring-[#00000033] outline-none rounded-lg p-3 text-sm'
            >
              <option value=''>
                {loadingStates
                  ? 'Loading States...'
                  : states?.length === 0
                  ? '-'
                  : 'Select State'}
              </option>
              {states?.map((state) => (
                <option key={state.id} value={state.name}>
                  {state.name}
                </option>
              ))}
            </select>
            <div className='absolute top-[50%] right-4 transform -translate-y-1/2 pointer-events-none text-blue-600 text-2xl'>
              <img src={dropdownarrow} alt='dropdown_icon' />
            </div>
          </div>
        </div>

        {formProps.values.country && (
          <CustomInput
            label='Company Name'
            type='text'
            name='companyName'
            disabled={formProps.isSubmitting || sendingForm}
            id='companyName'
            placeholder='Enter company name'
            value={formProps.values.companyName}
            onChange={formProps.handleChange}
            required={true}
          />
        )}

        <div>
          <Button
            isLoading={formProps.isSubmitting || sendingForm}
            type='primary'
            buttonType='submit'
            disabled={!formProps.isValid || formProps.isSubmitting}
            size='large'
          >
            {hasChanges ? 'Save and Continue' : 'Continue'}
          </Button>
        </div>
      </CustomForm>
    </div>
  )
}

export default FormOne
