import { Switch } from 'antd'
import { useState, useEffect } from 'react'
import Dropdown from '../../Dropdown.json'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import CustomForm from '../../ui/CustomForm'
import CustomSelect from '../../ui/CustomSelect'
import Button from '../Button'
import useJobDetailsForm from '../../features/contracts/useJobDetailsForm'
import { useSearchParams } from 'react-router-dom'
import { formatISO } from 'date-fns'
const FormTwo = ({ formProps, nextStep, savedState }) => {
  const [searchParams] = useSearchParams()
  const contractType = searchParams.get('contractType') || null
  const { updateForm, sendingForm } = useJobDetailsForm()
  const today = new Date().toISOString().split('T')[0]
  const [showSwitch, setShowSwitch] = useState(Boolean(savedState.endDate) || false)
  const [settingTemplate, setSettingTemplate] = useState(false)
  const [hasChanges, setHasChanges] = useState(false)

  const initialValues = {
    roleTitle: savedState.roleTitle || '',
    seniorityLevel: savedState.seniorityLevel || '',
    scopeOfWork: savedState.scopeOfWork || '',
    startDate: savedState.startDate
      ? formatISO(new Date(savedState.startDate), { representation: 'date' })
      : '',
    endDate: savedState.endDate
      ? formatISO(new Date(savedState?.endDate), { representation: 'date' })
      : '',
    explanationOfScopeOfWork: savedState.explanationOfScopeOfWork || '',
  }

  useEffect(() => {
    const changesDetected = Object.keys(initialValues).some(
      (key) => formProps.values[key] !== initialValues[key]
    )
    setHasChanges(changesDetected)
  }, [formProps.values, initialValues])

  const handleSow = (e) => {
    formProps.setFieldValue('scopeOfWork', e.target.value)
    handleSetTemplate(e.target.value)
  }

  const handleSetTemplate = (name) => {
    if (!name) return
    setSettingTemplate(true)
    const selected = Dropdown.scopeOfWork.explanation.find((el) => el.title === name)
    if (selected) {
      const responsibilitiesText = selected.responsibilities.map((item) => `- ${item}`).join('\n')
      formProps.setFieldValue('explanationOfScopeOfWork', responsibilitiesText)
    }
    setSettingTemplate(false)
  }

  return (
    <div className='flex flex-col gap-4'>
      <div className='space-y-1'>
        <h1 className='text-lg font-semibold leading-normal'>Role Details</h1>
        <div className='text-sm font-medium leading-normal' style={{ color: 'rgba(0, 0, 0, 0.50)' }}>
          {contractType === 'full-time' ? 'Full Time Role' : 'Gig Based Role'}
        </div>
      </div>

      <CustomForm onSubmit={formProps.handleSubmit}>
        <CustomSelect
          label='Role Title'
          name='roleTitle'
          onBlur={formProps.handleBlur}
          value={formProps.values.roleTitle}
          placeholder='Select Role Title...'
          onChange={formProps.handleChange}
          options={Dropdown.roleTitle}
        />

        <CustomSelect
          label='Seniority Level'
          name='seniorityLevel'
          onBlur={formProps.handleBlur}
          value={formProps.values.seniorityLevel}
          onChange={formProps.handleChange}
          placeholder='Select seniority level..'
          options={Dropdown.seniorityLevels}
        />

        <CustomSelect
          label='Scope of work template'
          name='scopeOfWork'
          onBlur={formProps.handleBlur}
          onChange={handleSow}
          value={settingTemplate ? 'Setting template...' : formProps.values.scopeOfWork}
          placeholder={settingTemplate ? 'Setting Template... ' : 'Choose template..'}
          disabled={settingTemplate}
          options={Dropdown.scopeOfWork.options}
        />

        <div className='relative flex flex-col gap-1 w-full md:gap-3'>
          <div className='flex justify-between'>
            <label htmlFor='startDate' className='text-sm font-semibold leading-normal'>
              Start Date <span className='text-red-500'>*</span>
            </label>
          </div>
          <input
            type='date'
            name='startDate'
            id='startDate'
            onClick={(e) => e.target.showPicker()}
            onBlur={formProps.handleBlur}
            value={formProps.values.startDate}
            onChange={formProps.handleChange}
            min={today}
            className='w-full bg-transparent border outline-gray-400 rounded-lg p-3 text-sm'
            style={{ borderColor: 'rgba(0, 0, 0, 0.20)' }}
          />
        </div>

        <div className='relative flex flex-col gap-1 md:gap-3 w-full text-sm'>
          <div className='flex justify-between'>
            <label
              htmlFor='endDate'
              className={`font-semibold leading-normal ${!showSwitch && 'opacity-40'}`}
            >
              End Date
            </label>

            {contractType === 'full-time' && (
              <Switch size='small' checked={showSwitch} onChange={() => setShowSwitch(!showSwitch)} />
            )}
          </div>
          <input
            type='date'
            name='endDate'
            id='endDate'
            disabled={contractType === 'full-time' && !showSwitch}
            value={formProps.values.endDate}
            onChange={formProps.handleChange}
            onClick={(e) => e.target.showPicker()}
            min={formProps.values.startDate}
            className='w-full disabled:opacity-50 bg-transparent border outline-gray-400 rounded-lg p-4'
            style={{ borderColor: 'rgba(0, 0, 0, 0.20)' }}
          />
        </div>

        <div className='flex flex-col gap-1 w-full md:gap-3 text-sm'>
          <label htmlFor='scope of work' className='font-semibold leading-normal'>
            Scope of explanation and tech stack requirements
          </label>
          <textarea
            name='explanationOfScopeOfWork'
            onBlur={formProps.handleBlur}
            id='scope of work'
            rows='7'
            value={formProps.values.explanationOfScopeOfWork}
            onChange={formProps.handleChange}
            className='bg-transparent border outline-gray-400 rounded-lg px-4 py-2'
            style={{ borderColor: 'rgba(0, 0, 0, 0.20)' }}
          ></textarea>
        </div>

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
export default FormTwo
