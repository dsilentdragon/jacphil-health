import { useState, type FormEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ArrowRight, ChevronLeft, CircleHelp, HeartPulse, ShieldCheck, Stethoscope } from 'lucide-react'
import { useAuth, type PlatformRole } from '../lib/auth'
import './AuthFlow.css'

export type AuthMode = 'login' | 'register' | 'apply' | 'practitioner-login' | 'application-status' | 'admin-login' | 'forgot' | 'reset' | 'verify'
const config: Record<AuthMode, { eyebrow: string; title: string; copy: string; formTitle: string }> = {
  login: { eyebrow:'PATIENT SIGN IN', title:'Welcome back to better care.', copy:'Your health journey, right where you left it.', formTitle:'Patient sign in' },
  register: { eyebrow:'PATIENT ACCOUNT', title:'Your health journey starts here.', copy:'A thoughtful space for your care, created around you.', formTitle:'Create an account' },
  apply: { eyebrow:'FOR PRACTITIONERS', title:'Care makes a difference.', copy:'Learn about joining the Jacphil Health practitioner community.', formTitle:'Practitioner application' },
  'practitioner-login': { eyebrow:'PRACTITIONER ACCESS', title:'Good to have you back.', copy:'A dedicated space for your professional practice.', formTitle:'Practitioner sign in' },
  'application-status': { eyebrow:'APPLICATION STATUS', title:'Stay in the loop.', copy:'Application tracking will be available once the service is connected.', formTitle:'Application status' },
  'admin-login': { eyebrow:'INTERNAL ACCESS', title:'Jacphil administration.', copy:'A separate workspace for authorized platform administrators.', formTitle:'Administrator sign in' },
  forgot: { eyebrow:'ACCOUNT RECOVERY', title:'Forgot your password?', copy:'We’ll help you get back to your account when account services are available.', formTitle:'Reset your password' },
  reset: { eyebrow:'ACCOUNT RECOVERY', title:'Set a new password.', copy:'Password reset requires a valid, secure recovery link.', formTitle:'New password' },
  verify: { eyebrow:'ACCOUNT VERIFICATION', title:'Verify your account.', copy:'Account verification requires a secure link from Jacphil Health.', formTitle:'Verify your account' },
}
const unavailableMessage: Partial<Record<AuthMode,string>> = {
  register:'Account creation is not available yet. No information was submitted or stored.',
  apply:'Online applications are not available yet. No professional details were submitted or stored.',
  'application-status':'Application tracking is not available yet. No application information was retrieved.',
  reset:'Password reset is not available yet. No password was changed.',
  verify:'Account verification is not available yet. No account was verified.',
}
function Field({ label, name, type='text', placeholder, required=true, minLength }: {label:string;name:string;type?:string;placeholder:string;required?:boolean;minLength?:number}) { return <label className="field">{label}<input name={name} type={type} placeholder={placeholder} required={required} minLength={minLength} autoComplete={name==='password'?'current-password':name==='identifier'?'username':undefined}/></label> }

export default function AuthFlow({mode}: {mode:AuthMode}) {
  const {signIn,recover,pending} = useAuth()
  const navigate=useNavigate()
  const location=useLocation()
  const [message,setMessage]=useState('')
  const c=config[mode]
  const recoveryFor=new URLSearchParams(location.search).get('for')
  const portal:PlatformRole=mode==='admin-login'||recoveryFor==='admin'?'admin':mode==='practitioner-login'||mode==='apply'||mode==='application-status'||recoveryFor==='practitioner'?'practitioner':'patient'
  const isSignIn=['login','practitioner-login','admin-login'].includes(mode)
  const isPractitioner=['apply','practitioner-login','application-status'].includes(mode)
  const backToSignIn=portal==='admin'?'/internal/admin-login':portal==='practitioner'?'/practitioner-login':'/login'
  const recoveryPath=portal==='practitioner'?'/forgot-password?for=practitioner':portal==='admin'?'/forgot-password?for=admin':'/forgot-password'
  async function submit(e:FormEvent<HTMLFormElement>) {
    e.preventDefault();setMessage('')
    const data=new FormData(e.currentTarget)
    const identifier=String(data.get('identifier')||'').trim()
    if (isSignIn) {
      const outcome=await signIn({identifier,password:String(data.get('password')||''),portal})
      if (outcome.ok) navigate(`/${outcome.user.role}`,{replace:true})
      else setMessage(outcome.message)
      return
    }
    if (mode==='forgot') { const outcome=await recover(identifier,portal);if(!outcome.ok)setMessage(outcome.message);return }
    if (mode==='reset'&&data.get('password')!==data.get('confirm')) {setMessage('Passwords do not match.');return}
    setMessage(unavailableMessage[mode]||'This service is not available yet.')
  }
  return <section className="auth-section"><div className="container auth-grid"><div className="auth-intro"><span className="eyebrow"><span className="eyebrow-dot"/>{c.eyebrow}</span><h1>{c.title}</h1><p>{c.copy}</p><div className="auth-assurance"><ShieldCheck size={21}/><span>Designed with privacy, clarity and care in mind.</span></div><span className="auth-shape"><HeartPulse size={115} strokeWidth={.8}/></span>{isPractitioner&&<div className="auth-professional-note"><Stethoscope size={21}/><span>Practitioner access will require independent credential and scope-of-practice verification.</span></div>}</div><div className="form-card auth-card"><div className="auth-form-heading"><h2>{c.formTitle}</h2><p>{mode==='admin-login'?'For provisioned administrators only. Public registration is not available.':mode==='practitioner-login'?'Use your registered email or phone number.':mode==='login'?'Use your email address or phone number.':mode==='apply'?'Professional credentials will be reviewed through a secure onboarding process.': 'This service requires a secure account connection.'}</p></div><div className="auth-service-notice"><CircleHelp size={18}/><span>Account services are not connected yet. Please do not enter a real password or sensitive information.</span></div>{message&&<div className="auth-error" role="alert"><CircleHelp size={18}/>{message}</div>}
    <form onSubmit={submit}>
      {['register','apply'].includes(mode)&&<div className="form-row"><Field name="first" label="First name" placeholder="First name"/><Field name="last" label="Last name" placeholder="Last name"/></div>}
      {mode==='apply'&&<><Field name="title" label="Professional title" placeholder="Your professional title"/><Field name="specialty" label="Area of practice" placeholder="Your specialty"/><Field name="qualification" label="Relevant qualification" placeholder="Your qualification"/><p className="auth-inline-note"><ShieldCheck size={16}/> Credentials cannot be submitted or verified here yet. A secure application process is required.</p></>}
      {mode!=='reset'&&mode!=='verify'&&<Field name="identifier" label={mode==='admin-login'?'Administrator email':mode==='application-status'?'Application email':isSignIn||mode==='forgot'?'Email address or phone number':'Email address'} type={mode==='admin-login'||mode==='application-status'||mode==='register'||mode==='apply'?'email':'text'} placeholder={mode==='admin-login'?'name@organization.com':'Email address or phone number'}/>}
      {mode==='application-status'&&<Field name="reference" label="Application reference" placeholder="Your application reference"/>}
      {(isSignIn||mode==='register'||mode==='reset')&&<Field name="password" label="Password" type="password" placeholder="Password" minLength={8}/>}
      {mode==='reset'&&<Field name="confirm" label="Confirm new password" type="password" placeholder="Confirm password" minLength={8}/>}
      {mode==='verify'&&<Field name="code" label="Verification code" placeholder="Code from your secure link"/>}
      {['register','apply'].includes(mode)&&<label className="checkbox-line"><input type="checkbox" required/><span>I have read the <Link to="/terms">terms</Link> and <Link to="/privacy">privacy information</Link>. I understand this form does not submit information.</span></label>}
      <button className="btn btn-primary form-submit" type="submit" disabled={pending}>{pending?'Please wait…':mode==='login'?'Sign in':mode==='practitioner-login'?'Practitioner sign in':mode==='admin-login'?'Administrator sign in':mode==='register'?'Create account':mode==='apply'?'Continue application':mode==='application-status'?'Check status':mode==='forgot'?'Request reset':mode==='reset'?'Set new password':'Verify account'} <ArrowRight size={17}/></button>
    </form>
    {isSignIn&&<div className="auth-links"><Link to={recoveryPath}>Forgot password?</Link>{mode==='login'?<Link to="/register">Create account</Link>:mode==='practitioner-login'?<Link to="/apply">Apply to join</Link>:null}</div>}
    {mode==='login'&&<div className="auth-alternate"><span>Are you a healthcare professional?</span><Link to="/practitioner-login">Practitioner sign in <ArrowRight size={15}/></Link><Link to="/apply">Practitioner application <ArrowRight size={15}/></Link></div>}
    {mode==='practitioner-login'&&<p className="switch-auth"><Link to="/application-status">Application status</Link> · <Link to="/login">Patient sign in</Link></p>}
    {mode==='apply'&&<p className="switch-auth">Already applied? <Link to="/application-status">Application status</Link> · <Link to="/practitioner-login">Sign in</Link></p>}
    {mode==='register'&&<p className="switch-auth">Already have an account? <Link to="/login">Sign in</Link></p>}
    {mode==='admin-login'&&<p className="switch-auth"><Link to="/">Return to Jacphil Health</Link></p>}
    {['forgot','reset','verify','application-status'].includes(mode)&&<p className="switch-auth"><Link to={backToSignIn}><ChevronLeft size={14}/> Back to sign in</Link></p>}
  </div></div></section>
}
