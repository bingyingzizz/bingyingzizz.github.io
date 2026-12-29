# imp.gaussian-kernel-fourier · implication · reviewed translation

def.fourier-transform-schwartz + prop.gaussian-schwartz + thm.gaussian-fixed-by-fourier + prop.fourier-transform-rules ⇒ cor.gaussian-kernel-fourier

Use the self-duality of the standard Gaussian and the scaling formula

Put $f(x)=e^{-\pi x^2}$ and $a=\delta^{-1/2}>0$. By `prop.gaussian-schwartz` we have $K_\delta(x)=a f(ax)$ in $\mathcal S$. Pull out the constant by `def.fourier-transform-schwartz` and use the scaling rule in `prop.fourier-transform-rules` together with `thm.gaussian-fixed-by-fourier` to obtain
$$\widehat{K_\delta}(\xi)=a\,a^{-1}\hat f(\xi/a)=f(\sqrt\delta\,\xi)=e^{-\pi\delta\xi^2}.$$

[Chinese original](./imp.gaussian-kernel-fourier.md)
