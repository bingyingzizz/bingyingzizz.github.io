# imp.q23-holomorphic-jacobian · implication · draft translation

thm.cauchy-riemann + def.jacobian ⇒ prop.holomorphic-real-jacobian

Computing the real differential matrix using the Cauchy–Riemann equations

Write $f=u+iv$. By `thm.cauchy-riemann`, $f$ is real differentiable at $a$ and $u_x=v_y,\ u_y=-v_x,\ f'(a)=u_x+i v_x$, with the partial derivatives evaluated at $a$. Thus by `def.jacobian`,
$$D_{\mathbb R}f(a)=\begin{pmatrix}u_x&-v_x\\v_x&u_x\end{pmatrix},\qquad \det D_{\mathbb R}f(a)=u_x^2+v_x^2=|f'(a)|^2.$$
When $f'(a)\ne0$, the determinant is positive, so the real differential is invertible and orientation preserving.

[Chinese original](./imp.q23-holomorphic-jacobian.md)
