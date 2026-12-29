# imp.fourier-transform-convolution-fubini · implication · draft translation

By Fubini's theorem, interchange the order of integration. The inner integral is the Fourier transform of $g(\cdot-t)$; by `prop.fourier-affine-modulation` take $a=1,b=-t,c=0$,
$$\widehat{f*g}(\xi)=\int f(t)\left(\int g(x-t)e^{-2\pi ix\xi}\,dx\right)dt
=\int f(t)e^{-2\pi it\xi}\hat g(\xi)\,dt=\hat f(\xi)\hat g(\xi).$$

[Chinese original](./imp.fourier-transform-convolution-fubini.md)
