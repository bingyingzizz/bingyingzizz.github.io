# imp.schwartz-position-derivative · implication · draft translation

By `prop.schwartz-closed-derivative-x` and `prop.schwartz-pointwise-algebra`, $u,v$ and $w=u\bar\psi$ belong to Schwartz space. For $w$ and the constant function $1$, apply `lem.schwartz-integration-by-parts` to obtain $\int w'=0$. By `thm.derivative-rules`,
$$w'=|\psi|^2+(x-x_0)(\psi'\bar\psi+\psi\overline{\psi'})=|\psi|^2+2\operatorname{Re}(v\bar u),$$
because $-2\pi i\xi_0\psi\bar u$ is purely imaginary. Integrate using the inner-product convention of `prop.schwartz-inner-product` to obtain $0=1+2\operatorname{Re}\langle v,u\rangle$. Both vectors are therefore nonzero; by `thm.cauchy-schwarz`,


> continued in proofs/imp.schwartz-position-derivative.en.3.md
