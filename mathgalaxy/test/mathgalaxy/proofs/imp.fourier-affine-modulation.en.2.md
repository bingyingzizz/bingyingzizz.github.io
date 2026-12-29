# imp.fourier-affine-modulation · implication · draft translation

First translate $f$ into $f(\cdot+b)$, then dilate and modulate; `prop.schwartz-closed-translation-dilation-modulation` gives $g\in\mathcal S$. Set $\eta=(\xi+c)/a$. By `prop.fourier-transform-well-defined`, $H(u)=f(u)e^{-2\pi iu\eta}$ is continuous and integrable. Combine the phases using `prop.exp-properties` to obtain
$$g(x)e^{-2\pi ix\xi}=f(ax+b)e^{-2\pi ix(\xi+c)}=e^{2\pi ib\eta}H(ax+b).$$
Apply `lem.integral-affine-real-line` to $H$ for the substitution $u=ax+b$, and integrate to obtain $e^{2\pi ib\eta}a^{-1}\hat f(\eta)$.

[Chinese original](./imp.fourier-affine-modulation.md)
