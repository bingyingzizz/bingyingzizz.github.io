# imp.nt-euler-fermat · implication · draft translation

def.prime + def.euler-phi + thm.euler-theorem + prop.integer-congruence-laws ⇒ thm.fermat-little

First take positive remainders, then apply Euler's theorem to a prime modulus

Let $p$ be prime. By `def.prime`, each number in $1,\ldots,p-1$ is coprime to $p$, whereas $p$ itself is not coprime to $p$. Hence `def.euler-phi` gives $\varphi(p)=p-1$.

Take any integer $a$. If $p\nmid a$, then $\gcd(a,p)=1$; taking $n=p$ in Euler's theorem gives $a^{p-1}\equiv1\pmod p$. By compatibility of congruence with multiplication, multiplying both sides by $a$ gives $a^p\equiv a\pmod p$.

If $p\mid a$, then $a^p\equiv0\equiv a\pmod p$. Thus the second congruence holds for every integer $a$.

[Chinese original](./imp.nt-euler-fermat.md)
