# imp.fourier-affine-modulation · implication · draft translation

Translate $f$ to $f(\cdot+b)$, then dilate and modulate it. By `prop.schwartz-closed-translation-dilation-modulation`, $g\in\mathcal S$. Set $\eta=(\xi+c)/a$. According to `prop.fourier-transform-well-defined`, $H(u)=f(u)e^{-2\pi iu\eta}$ is continuous and integrable. Combine phase factors using `prop.exp-properties` to get
$$g(x)e^{-2\pi ix\xi}=f(ax+b)e^{-2\pi ix(\xi+c)}=e^{2\pi ib\eta}H(ax+b).$$
Apply `lem.integral-affine-real-line` to $H$ with the substitution $u=ax+b$. Integration gives $e^{2\pi ib\eta}a^{-1}\hat f(\eta)$.

[Chinese original](./imp.fourier-affine-modulation.md)
