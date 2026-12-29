# imp.fourier-transform-convolution-fubini · implication · draft translation

By `prop.convolution-schwartz-closed`, the convolution is in Schwartz space, so its Fourier transform is defined at every frequency. Fix frequency $\xi$ and consider the continuous function $H(x,t)=f(t)g(x-t)e^{-2\pi ix\xi}$. By `cor.continuous-measurable`, $H$ is Borel measurable. By `cor.borel-product` (take singleton spaces for the other factors), the planar Borel sets belong to the product $\sigma$-algebra of the two Lebesgue measurable spaces. Lebesgue measure on the real line is $\sigma$-finite. By `prop.complex-exp-polar` the exponential factor has modulus $1$. Apply `thm.tonelli` to get


> continued in proofs/imp.fourier-transform-convolution-fubini.en.3.md
