import { text } from "express";
import mailgen from "mailgen"
import nodemailer from "nodemailer";

const emailVerificationMailgenContenet=(username,verificationUrl)=>{

    const email = {
        body: {
            name:username,
            intro: 'Welcome to our App We\'re very excited to have you on board.',
            action: {
                instructions: 'To verify your email pls click the button below',
                button: {
                    color: '#22BC66', // Optional action button color
                    text: 'verify your email',
                    link: verificationUrl
                }
            },
            outro: 'Need help, or have questions? Just reply to this email, we\'d love to help.'
        }   
    };
    return email
}


const forgotPasswordMailgenContenet=(username,passwordResetUrl)=>{
    const email={
        body:{
            name:username,
            intro:'We got a request to reset your account\'s password',
            action: {
                instructions: 'To reset your password pls click the button below',
                button: {
                    color: '#22BC66', // Optional action button color
                    text: 'Reset your password',
                    link: passwordResetUrl
                }
            },
            outro: 'Need help, or have questions? Just reply to this email, we\'d love to help.'
        }   
    };
    return email
}


const sendEmail=async (options)=>{
    //step 1: start using the package by importing and configuring it:
    //step 2: create mail 
    //step:3 creater transporter obj
    //step:4 send email

    const mailGenerator = new mailgen({
        theme: 'default',
        product: {
            name: 'Project Management App',
            link: 'https://ProjectMangement.com'
        }
    });

    const emailText=mailGenerator.generatePlaintext(options.mailGenContent)
    const emailHtml=mailGenerator.generate(options.mailGenContent)

    // Looking to send emails in production? Check out our Email API/SMTP product!
    const transporter = nodemailer.createTransport({
        host: process.env.MAILTRAP_SMTP_HOST,
        port: process.env.MAILTRAP_SMTP_PORT,
        auth: {
            user: process.env.MAILTRAP_SMTP_USERNAME,
            pass: process.env.MAILTRAP_SMTP_PASSWORD
        }
    });

    const mail={
        from:"mail.taskmanager@example.com",
        to:options.email,
        subject:options.subject,
        text:emailText,
        html:emailHtml
    }

    try{
        await transporter.sendMail(mail)
    }catch(e){
        console.error("Email service failed silently. Make sure that you have provided your MAILTRAP credentials in the .env file")
        console.error("Error:",e)
    }
    return mailGenerator
}


export {emailVerificationMailgenContenet,forgotPasswordMailgenContenet,sendEmail} 