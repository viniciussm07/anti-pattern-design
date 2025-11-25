import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Checkbox } from './ui/checkbox';
import { Progress } from './ui/progress';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { CheckCircle2, XCircle, AlertCircle } from 'lucide-react';

export function GoodPatternForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    terms: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const calculatePasswordStrength = (password: string) => {
    let strength = 0;
    if (password.length >= 8) strength += 25;
    if (password.length >= 12) strength += 25;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength += 25;
    if (/\d/.test(password)) strength += 15;
    if (/[^a-zA-Z\d]/.test(password)) strength += 10;
    return Math.min(strength, 100);
  };

  const passwordStrength = calculatePasswordStrength(formData.password);

  const handleChange = (field: string, value: string | boolean) => {
    setFormData({ ...formData, [field]: value });
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors({ ...errors, [field]: '' });
    }
  };

  const handleBlur = (field: string) => {
    setTouched({ ...touched, [field]: true });
    
    // Validate on blur
    const newErrors = { ...errors };
    
    if (field === 'email' && formData.email && !validateEmail(formData.email)) {
      newErrors.email = 'Por favor, insira um endereço de email válido';
    }
    
    if (field === 'password' && formData.password && passwordStrength < 50) {
      newErrors.password = 'A senha é muito fraca';
    }
    
    if (field === 'confirmPassword' && formData.confirmPassword !== formData.password) {
      newErrors.confirmPassword = 'As senhas não coincidem';
    }
    
    setErrors(newErrors);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isFormValid) {
      console.log('Form submitted:', formData);
      setIsSubmitted(true);
      // Reset form after showing success message
      setTimeout(() => {
        setFormData({
          name: '',
          email: '',
          password: '',
          confirmPassword: '',
          terms: false,
        });
        setTouched({});
        setErrors({});
        setIsSubmitted(false);
      }, 5000);
    }
  };

  const isFormValid = 
    formData.name &&
    formData.email &&
    validateEmail(formData.email) &&
    passwordStrength >= 50 &&
    formData.password === formData.confirmPassword &&
    formData.terms;

  return (
    <div className="bg-white p-6 rounded-lg">
      <h2 className="mb-2">Criar Conta</h2>
      <p className="text-sm text-muted-foreground mb-6">
        Junte-se a nós hoje e comece sua jornada
      </p>

      {isSubmitted && (
        <Alert className="mb-6 border-green-200 bg-green-50">
          <CheckCircle2 className="size-4 text-green-600" />
          <AlertTitle className="text-green-900">Conta criada com sucesso!</AlertTitle>
          <AlertDescription className="text-green-800">
            Bem-vindo! Sua conta foi criada com sucesso. Você receberá um email de confirmação em breve.
          </AlertDescription>
        </Alert>
      )}
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Label htmlFor="name">Nome Completo</Label>
          <Input
            id="name"
            type="text"
            value={formData.name}
            onChange={(e) => handleChange('name', e.target.value)}
            onBlur={() => handleBlur('name')}
            placeholder="João Silva"
            className="mt-1"
          />
        </div>

        <div>
          <Label htmlFor="email">Endereço de Email</Label>
          <Input
            id="email"
            type="email"
            value={formData.email}
            onChange={(e) => handleChange('email', e.target.value)}
            onBlur={() => handleBlur('email')}
            placeholder="joao@exemplo.com"
            className="mt-1"
          />
          <div className="min-h-[20px] mt-1">
            {touched.email && errors.email && (
              <div className="flex items-center gap-1 text-sm text-red-600">
                <XCircle className="size-4" />
                {errors.email}
              </div>
            )}
            {touched.email && formData.email && !errors.email && (
              <div className="flex items-center gap-1 text-sm text-green-600">
                <CheckCircle2 className="size-4" />
                Parece bom!
              </div>
            )}
          </div>
        </div>

        <div>
          <Label htmlFor="password">Senha</Label>
          <Input
            id="password"
            type="password"
            value={formData.password}
            onChange={(e) => handleChange('password', e.target.value)}
            onBlur={() => handleBlur('password')}
            placeholder="Digite uma senha forte"
            className="mt-1"
          />
          <div className="min-h-[48px] mt-2">
            {formData.password && (
              <div>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-muted-foreground">Força da senha:</span>
                  <span className={`${
                    passwordStrength < 50 ? 'text-red-600' : 
                    passwordStrength < 75 ? 'text-yellow-600' : 
                    'text-green-600'
                  }`}>
                    {passwordStrength < 50 ? 'Fraca' : 
                     passwordStrength < 75 ? 'Boa' : 
                     'Forte'}
                  </span>
                </div>
                <Progress value={passwordStrength} className="h-2" />
              </div>
            )}
          </div>
        </div>

        <div>
          <Label htmlFor="confirmPassword">Confirmar Senha</Label>
          <Input
            id="confirmPassword"
            type="password"
            value={formData.confirmPassword}
            onChange={(e) => handleChange('confirmPassword', e.target.value)}
            onBlur={() => handleBlur('confirmPassword')}
            placeholder="Confirme sua senha"
            className="mt-1"
          />
          <div className="min-h-[20px] mt-1">
            {touched.confirmPassword && errors.confirmPassword && (
              <div className="flex items-center gap-1 text-sm text-red-600">
                <XCircle className="size-4" />
                {errors.confirmPassword}
              </div>
            )}
            {touched.confirmPassword && formData.confirmPassword && !errors.confirmPassword && (
              <div className="flex items-center gap-1 text-sm text-green-600">
                <CheckCircle2 className="size-4" />
                As senhas coincidem!
              </div>
            )}
          </div>
        </div>

        <div className="flex items-start gap-2">
          <Checkbox
            id="terms"
            checked={formData.terms}
            onCheckedChange={(checked) => handleChange('terms', checked as boolean)}
          />
          <Label htmlFor="terms" className="text-sm cursor-pointer">
            Concordo com os{' '}
            <a href="#" className="text-blue-600 hover:underline">
              Termos de Serviço
            </a>{' '}
            e{' '}
            <a href="#" className="text-blue-600 hover:underline">
              Política de Privacidade
            </a>
          </Label>
        </div>

        <Button
          type="submit"
          className="w-full"
          disabled={!isFormValid}
        >
          Criar Conta
        </Button>
      </form>

      <div className="mt-6 text-center text-sm text-muted-foreground">
        Já tem uma conta?{' '}
        <a href="#" className="text-blue-600 hover:underline">
          Entrar
        </a>
      </div>
    </div>
  );
}
