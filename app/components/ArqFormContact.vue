
<template>
  <section class="max-w-2xl mx-auto p-8 bg-slate-200 rounded-xl shadow-md mt-10 text-2xl">
    <h1 class="text-3xl font-bold mb-8 text-center  text-slate-800">
      {{ $t('form.contact') }}
    </h1>

    <form class="space-y-6" @submit.prevent="handleSubmit">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label for="name" class="block text-lg font-medium text-slate-800 mb-2">
            {{ $t('form.name') }}
          </label>

          <input
            id="name"
            v-model="form.name"
            type="text"
            class="mt-1 block w-full rounded-lg border border-gray-300 shadow-sm p-3 focus:border-indigo-500 focus:ring-indigo-500 text-lg"
          >

          <p v-if="errors.name" class="text-red-400 text-sm mt-2">
            {{ errors.name }}
          </p>
        </div>

        <div>
          <label for="email" class="block text-lg font-medium  text-slate-800 mb-2">
            {{ $t('form.email') }}
          </label>

          <input
            id="email"
            v-model="form.email"
            type="email"
            :placeholder="$t('form.emailPlaceholder')"
            class="mt-1 block w-full rounded-lg border border-gray-300 shadow-sm p-3 focus:border-indigo-500 focus:ring-indigo-500 text-lg"
          >

          <p v-if="errors.email" class="text-red-400 text-sm mt-2">
            {{ errors.email }}
          </p>
        </div>
      </div>

      <div>
        <label for="message" class="block text-lg font-medium text-slate-800 mb-2">
          {{ $t('form.message') }}
        </label>

        <textarea
          id="message"
          v-model="form.message"
          rows="6"
          :placeholder="$t('form.messagePlaceholder')"
          class="mt-1 block w-full rounded-lg border border-gray-300 shadow-sm p-3 focus:border-indigo-500 focus:ring-indigo-500 text-lg"
        />

        <p v-if="errors.message" class="text-red-400 text-sm mt-2">
          {{ errors.message }}
        </p>
      </div>

      <div class="text-center">
        <button
          type="submit"
          :disabled="isSubmitting"
          class="inline-flex justify-center py-3 px-8 border border-transparent shadow-sm text-lg font-medium rounded-lg text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          {{ isSubmitting ? $t('form.sending') : $t('form.send') }}
        </button>
      </div>
    </form>

    <p v-if="successMessage" class="mt-6 text-green-400 text-center text-lg">
      {{ successMessage }}
    </p>
  </section>
</template>

<script setup lang="ts">
interface FormFields {
  name: string
  email: string
  message: string
}

interface SendEmailResponse {
  ok: boolean
}

const { t } = useI18n()

const form = reactive<FormFields>({
  name: '',
  email: '',
  message: ''
})

const errors = reactive<FormFields>({
  name: '',
  email: '',
  message: ''
})

const successMessage = ref<string>('')
const isSubmitting = ref<boolean>(false)

const validate = (): boolean => {
  let valid = true

  if (!form.name.trim()) {
    errors.name = t('form.errors.nameRequired')
    valid = false
  } else {
    errors.name = ''
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  if (!form.email.trim()) {
    errors.email = t('form.errors.emailRequired')
    valid = false
  } else if (!emailPattern.test(form.email)) {
    errors.email = t('form.errors.emailInvalid')
    valid = false
  } else {
    errors.email = ''
  }

  if (!form.message.trim()) {
    errors.message = t('form.errors.messageRequired')
    valid = false
  } else if (form.message.trim().length < 10) {
    errors.message = t('form.errors.messageMin')
    valid = false
  } else {
    errors.message = ''
  }

  return valid
}

const handleSubmit = async (): Promise<void> => {
  if (!validate()) return

  isSubmitting.value = true

  try {
    const response = await $fetch<SendEmailResponse>('/api/send-email', {
      method: 'POST',
      body: {
        name: form.name,
        email: form.email,
        message: form.message
      }
    })

    if (response.ok) {
      successMessage.value = t('form.success')
      form.name = ''
      form.email = ''
      form.message = ''
    } else {
      successMessage.value = t('form.fail')
    }
  } catch {
    successMessage.value = t('form.fail')
  } finally {
    isSubmitting.value = false
  }
}
</script>