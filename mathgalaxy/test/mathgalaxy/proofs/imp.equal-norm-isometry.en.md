# imp.equal-norm-isometry · implication · reviewed translation

def.form-isometry + def.bilinear-form ⇒ lem.equal-norm-isometry

Choosing either the difference or the sum as the reflection direction

For $q(v)\ne0$, set $s_v(z)=z-2\beta(z,v)v/q(v)$. It sends $v$ to $-v$, and $\beta(s_v(z),v)=-\beta(z,v)$, so $s_v^2=I$. When we expand $\beta(s_v(z),s_v(w))$, the sum of the three terms other than $\beta(z,w)$ is
$$(-2-2+4)\frac{\beta(z,v)\beta(w,v)}{q(v)}=0.$$
Hence $s_v$ is an isometric automorphism.

If $q(x-y)\ne0$, then $q(x-y)=2(q(x)-\beta(x,y))$ gives $s_{x-y}(x)=y$. Otherwise $q(x+y)=4q(x)\ne0$, and the same computation gives $s_{x+y}(x)=-y$; then compose with $-I$, which preserves the bilinear form.

[Chinese original](./imp.equal-norm-isometry.md)
