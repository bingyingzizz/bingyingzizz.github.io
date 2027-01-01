# integrals of rational functions on the real line　`thm.integral-rational`
English entry · root `../`
[in graph](../#n=thm.integral-rational)　·　[Chinese page (authoritative)](./thm.integral-rational.md)

## Notes · **reviewed**
**First calculation**

$$\int_{-\infty}^{\infty} \frac{\mathrm{d}x}{(x^2 + 1)^2} = \frac{\pi}{2}.$$

The only pole in the upper half-plane is $i$, of order $2$. The residue formula for a pole of order $m = 2$ gives

$$\operatorname{Res}\left( \frac{1}{(z^2+1)^2},\, i \right) = \frac{\mathrm{d}}{\mathrm{d}z}\left[ \frac{(z - i)^2}{(z^2+1)^2} \right]_{z=i} = \frac{\mathrm{d}}{\mathrm{d}z}\left[ \frac{1}{(z+i)^2} \right]_{z=i} = \frac{-2}{(2i)^3} = \frac{1}{4i}.$$

Thus the integral $= 2\pi i \cdot \dfrac{1}{4i} = \dfrac{\pi}{2}$. $\checkmark$

> continued in nodes/thm.integral-rational.en.4.md
