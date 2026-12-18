<script setup>
import { ref } from 'vue'
import BaseLabel from '../atoms/BaseLabel.vue'; import BaseInput from '../atoms/BaseInput.vue'; import BaseButton from '../atoms/BaseButton.vue'
import PasswordField from '../molecules/PasswordField.vue'; import DateField from '../molecules/DateField.vue'; import CheckboxRow from '../molecules/CheckboxRow.vue'; import AccordionItem from '../molecules/AccordionItem.vue'
import { passwordRules, dateError, isEmail } from '~/utils/validators'
const props = defineProps({ email: String }); const emit = defineEmits(['submit', 'back'])
const mail = ref(props.email || ''); const pw = ref(''); const date = ref({ d: '', m: '', y: '' }); const phone = ref(''); const consent = ref(false); const err = ref('')
function send() {
  if (!isEmail(mail.value)) return (err.value = 'Geçerli bir e-posta adresi girin.')
  if (passwordRules(pw.value).some(r => !r.ok)) return (err.value = 'Şifre kurallarını karşılamıyor.')
  const de = dateError(date.value); if (de) return (err.value = de)
  err.value = ''; emit('submit', { email: mail.value, password: pw.value })
}
</script>
<template>
  <div class="f">
    <BaseLabel>E-posta</BaseLabel>
    <div v-if="email" class="ro"><span>{{ email }}</span><b>✓</b></div>
    <BaseInput v-else v-model="mail" type="email" placeholder="E-posta" />
    <PasswordField v-model="pw" label="Bir şifre oluştur" required />
    <DateField v-model="date" label="Doğum tarihi" />
    <AccordionItem title="Daha fazla ekle & daha fazla kazan"><BaseLabel>Telefon</BaseLabel><BaseInput v-model="phone" placeholder="05xx xxx xx xx" /></AccordionItem>
    <CheckboxRow v-model="consent">H&M Group’a ait bir marka tarafından bana e-posta ve kısa mesaj yoluyla kişiselleştirilmiş promosyonlar gönderilmesini istiyorum. Bu onayı dilediğim zaman iptal edebilirim. 18 yaşında veya üzerinde olduğumu teyit ederim.</CheckboxRow>
    <p class="s">Kişisel verilerin <u>Gizlilik Bildirimi</u>’ne uygun olarak işlenecektir.</p>
    <p class="s">Devam ederek <u>Member Hüküm ve Koşulları</u>’nı kabul etmiş oluyorsun.</p>
    <div class="err">{{ err }}</div>
    <BaseButton @click="send">Kaydol</BaseButton>
    <BaseButton variant="outline" style="margin-top:10px" @click="$emit('back')">Girişe geri dön</BaseButton>
  </div>
</template>
<style scoped>
.f{display:grid;gap:18px}.ro{display:flex;justify-content:space-between;align-items:center;background:var(--card);border:1px solid #1b8a3a;padding:0 14px;height:50px;margin-top:6px}.ro b{color:#1b8a3a}
.s{font-size:11px;margin:0}.err{color:var(--red);min-height:18px}
</style>
