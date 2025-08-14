<?php
  /**
  * Requires the "PHP Email Form" library
  * The "PHP Email Form" library is available only in the pro version of the template
  * The library should be uploaded to: vendor/php-email-form/php-email-form.php
  * For more info and help: https://bootstrapmade.com/php-email-form/
  */

  // Replace contact@example.com with your real receiving email address
  $receiving_email_address = 'petiskosbar49@gmail.com';

  if( file_exists($php_email_form = '../assets/vendor/php-email-form/php-email-form.php' )) {
    include( $php_email_form );
  } else {
    die( 'Unable to load the "PHP Email Form" Library!');
  }


  // Protection anti-spam : honeypot
  if (!empty($_POST['website'])) {
    echo json_encode(['success' => false, 'error' => 'Spam détecté.']);
    exit;
  }

  // Validation des champs obligatoires
  $required = ['name', 'email', 'phone', 'date', 'time', 'people'];
  foreach ($required as $field) {
    if (empty($_POST[$field])) {
      echo json_encode(['success' => false, 'error' => 'Tous les champs obligatoires doivent être remplis.']);
      exit;
    }
  }

  $book_a_table = new PHP_Email_Form;
  $book_a_table->ajax = true;
  $book_a_table->to = $receiving_email_address;
  $book_a_table->from_name = $_POST['name'];
  $book_a_table->from_email = $_POST['email'];
  $book_a_table->subject = "Nouvelle réservation de table depuis le site web";

  // Uncomment below code if you want to use SMTP to send emails. You need to enter your correct SMTP credentials
  /*
  $book_a_table->smtp = array(
    'host' => 'example.com',
    'username' => 'example',
    'password' => 'pass',
    'port' => '587'
  );
  */

  $book_a_table->add_message( $_POST['name'], 'Nom');
  $book_a_table->add_message( $_POST['email'], 'Email');
  $book_a_table->add_message( $_POST['phone'], 'Téléphone', 4);
  $book_a_table->add_message( $_POST['date'], 'Date', 4);
  $book_a_table->add_message( $_POST['time'], 'Heure', 4);
  $book_a_table->add_message( $_POST['people'], 'Nombre de personnes', 1);
  $book_a_table->add_message( $_POST['message'], 'Message');

  $result = $book_a_table->send();
  if (strpos($result, 'OK') !== false) {
    echo json_encode(['success' => true, 'message' => 'Merci ! Votre réservation a bien été envoyée. Nous vous contacterons rapidement pour confirmation.']);
  } else {
    echo json_encode(['success' => false, 'error' => "Erreur lors de l'envoi de l'e-mail. Merci de réessayer plus tard ou de nous contacter par téléphone."]);
  }
?>
