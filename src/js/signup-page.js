import $ from "jquery";
import "./header.js";

const API_URL = "http://localhost:3000/users";

$(function () {
  const $form = $("#signup-form");
  if (!$form.length) return;

  const fields = {
    username: $form.find('[name="username"]'),
    email: $form.find('[name="email"]'),
    password: $form.find('[name="password"]'),
    confirm: $form.find('[name="confirm"]'),
  };
  const fieldNames = Object.keys(fields);

  const rules = {
    username: (value) => {
      if (!value) return "Username is required.";
      if (value.length < 3) return "Username must be at least 3 characters.";
      if (!/^[a-zA-Z0-9_]+$/.test(value))
        return "Username can only contain letters, numbers and underscores.";
      return "";
    },
    email: (value) => {
      if (!value) return "Email address is required.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
        return "Enter a valid email address.";
      return "";
    },
    password: (value) => {
      if (!value) return "Password is required.";
      if (value.length < 8) return "Password must be at least 8 characters.";
      if (!/[A-Za-z]/.test(value) || !/\d/.test(value))
        return "Password must contain letters and numbers.";
      return "";
    },
    confirm: (value) => {
      if (!value) return "Please confirm your password.";
      if (value !== fields.password.val()) return "Passwords do not match.";
      return "";
    },
  };

  const getValue = (name) => {
    const value = fields[name].val();
    return name === "username" || name === "email" ? value.trim() : value;
  };

  const setError = (name, error) => {
    fields[name].parent().next(".error").text(error);
    fields[name].attr("aria-invalid", error ? "true" : "false");
  };

  const validateField = (name) => {
    const error = rules[name](getValue(name));
    setError(name, error);
    return !error;
  };

  const $message = $("#form-message");
  const showMessage = (text, type) => {
    $message
      .text(text)
      .removeClass("text-red-400 text-green-400")
      .toggleClass(type, Boolean(type));
  };

  fieldNames.forEach((name) => {
    fields[name].on("blur", () => validateField(name));
    fields[name].on("input", () => {
      if (fields[name].attr("aria-invalid") === "true") {
        validateField(name);
      }
      if (name === "password" && fields.confirm.val()) {
        validateField("confirm");
      }
    });
  });

  $form.on("submit", async (event) => {
    event.preventDefault();
    showMessage("", null);

    const isValid = fieldNames.map(validateField).every(Boolean);
    if (!isValid) return;

    const payload = {
      username: getValue("username"),
      email: getValue("email").toLowerCase(),
      password: fields.password.val(),
    };

    const $submitBtn = $form.find('button[type="submit"]');
    const originalText = $submitBtn.text().trim();
    $submitBtn.prop("disabled", true).text("Creating account...");

    try {
      const users = await $.ajax({ url: API_URL, method: "GET" });
      const duplicate = users.some(
        (user) =>
          user.username?.toLowerCase() === payload.username.toLowerCase() ||
          user.email?.toLowerCase() === payload.email,
      );
      if (duplicate) {
        showMessage(
          "An account with this username or email already exists.",
          "text-red-400",
        );
        return;
      }

      await $.ajax({
        url: API_URL,
        method: "POST",
        contentType: "application/json",
        data: JSON.stringify(payload),
      });

      $form[0].reset();
      fieldNames.forEach((name) => fields[name].attr("aria-invalid", "false"));
      showMessage("Account created successfully!", "text-green-400");
    } catch (err) {
      console.error("Could not create account", err);
      showMessage(
        "Could not create account. Make sure the users API is running and try again.",
        "text-red-400",
      );
    } finally {
      $submitBtn.prop("disabled", false).text(originalText);
    }
  });
});
