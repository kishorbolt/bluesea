export interface ImageAssetMeta {
  width: number;
  height: number;
  blurDataURL: string;
}

export const LOGO_ASSET_META: ImageAssetMeta = {"width": 2172, "height": 724, "blurDataURL": "data:image/webp;base64,UklGRmwAAABXRUJQVlA4IGAAAACwAwCdASoYAAgAPtFWpEuoJKOhsAgBABoJYwAASnZWtHreucBfAAD+88iPa8DhWv8AfSLcWTuWhPf3JMOjggDzxrw+fpsz2nsuV8kwNwK36ikKQPcZzEYP3Kk5H/PmAAA="};

export const PROJECT_ASSET_META: Record<string, ImageAssetMeta> = {
  "/projects/project-01.webp": {
    "width": 1600,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRkoAAABXRUJQVlA4ID4AAADwAQCdASoQAAwAAwBSJYwAAueEa6DmtIAA/ugA2AyEQwAXEEFy3u9C6nZlCeLMtm3tQgoGJovAYhHvewHAAA=="
  },
  "/projects/project-02.webp": {
    "width": 1100,
    "height": 527,
    "blurDataURL": "data:image/webp;base64,UklGRlgAAABXRUJQVlA4IEwAAAAQAgCdASoQAAgAAwBSJZwC7AEfwKs0+QaAAP7oZ04/PzHGUdybjCsn48qwMZ5WpkhWGN4Uho1x1Df6/0hVzyPs/HW1FcDri0i1wAAA"
  },
  "/projects/project-03.webp": {
    "width": 1065,
    "height": 532,
    "blurDataURL": "data:image/webp;base64,UklGRkoAAABXRUJQVlA4ID4AAADwAQCdASoQAAgAAwBSJZQCsAERBX5+zYAA4n9B8SGGyyaQeDvMzVtyQuox1Ea6S08dxjvs9xQ5+tqF92QAAA=="
  },
  "/projects/project-04.webp": {
    "width": 1080,
    "height": 545,
    "blurDataURL": "data:image/webp;base64,UklGRlAAAABXRUJQVlA4IEQAAADQAQCdASoQAAgAAwBSJZQAAxaTw1AUQAD+1ivdv1p9kMj3y7xtpMk6mlU7Xgkjnsjk3X5MDOtih6KSzxnTJVt24EAAAA=="
  },
  "/projects/project-05.webp": {
    "width": 1100,
    "height": 527,
    "blurDataURL": "data:image/webp;base64,UklGRkYAAABXRUJQVlA4IDoAAADQAQCdASoQAAgAAwBSJQAAXI1uFr0jYAD8tK1JDrM7gElvwq+XizRTv6ZCSvMYkQyxIYJRbpT4EAAA"
  },
  "/projects/project-06.webp": {
    "width": 1110,
    "height": 515,
    "blurDataURL": "data:image/webp;base64,UklGRkQAAABXRUJQVlA4IDgAAADQAQCdASoQAAcAAwBSJYwCdAEOzXtEAAD+4NvoLZDPi19uLFT5wieHXs2GlBg2n/ioGC9FEKwAAA=="
  },
  "/projects/project-07.webp": {
    "width": 1103,
    "height": 527,
    "blurDataURL": "data:image/webp;base64,UklGRkAAAABXRUJQVlA4IDQAAACQAQCdASoQAAgAAwBSJQBOgBN2EgAA87wLmA2s4dJSKMUpRass+AqdqvvhDVfTn64nuUAA"
  },
  "/projects/project-08.webp": {
    "width": 1086,
    "height": 553,
    "blurDataURL": "data:image/webp;base64,UklGRlAAAABXRUJQVlA4IEQAAAAQAgCdASoQAAgAAwBSJZgCdAEQ/G7wjpwAAP5svlGpJFA/JRmkN/Gbb21/GKRNZ+5gw/Thr9Ux8XGw0b1/SopOWmAAAA=="
  },
  "/projects/project-09.webp": {
    "width": 1600,
    "height": 721,
    "blurDataURL": "data:image/webp;base64,UklGRkgAAABXRUJQVlA4IDwAAADQAQCdASoQAAcAAwBSJQBOgB6VERiUAAD+QPCICWxOKexexIxU/k9qBrdou3Wa0iY9uyg4ri/WgaIAAAA="
  },
  "/projects/project-10.webp": {
    "width": 540,
    "height": 960,
    "blurDataURL": "data:image/webp;base64,UklGRlQAAABXRUJQVlA4IEgAAADQAQCdASoJABAAAwBSJYwC7ADbId7HAAD921VIp99V8sGNhNZ7WuRrr7gldIKqhftF+HF1XQC32McZokCGwIZE41Wa+7WBAAA="
  },
  "/projects/project-11.webp": {
    "width": 575,
    "height": 573,
    "blurDataURL": "data:image/webp;base64,UklGRmwAAABXRUJQVlA4IGAAAABQAgCdASoQABAAAwBSJZQCdAEDHdfp/zrfwQAA/sqQ4Vz0OShjztwLaBg/RMFIEepuncdYTCa8h49nLP1mpg5+aenUI6hJnvPHxTDFRXzMRtKzHNV/RCJol2opUSV1AAA="
  },
  "/projects/project-12.webp": {
    "width": 960,
    "height": 720,
    "blurDataURL": "data:image/webp;base64,UklGRlgAAABXRUJQVlA4IEwAAADwAQCdASoQAAwAAwBSJYwC7B2gAdlKjAAA/OAIM4meb3YhO44hfjO+sVXa1240yy/RzcKt2EnQtGa+SChOHsGVAVhLkAPBNmXIAAAA"
  },
  "/projects/project-13.webp": {
    "width": 960,
    "height": 720,
    "blurDataURL": "data:image/webp;base64,UklGRmAAAABXRUJQVlA4IFQAAADwAQCdASoQAAwAAwBSJQBOgCG1U6ROqEAAzjW21oPLgqxSGxZXzJZkMunA7Q0+rniqPnuTqIYAYRmjJNkqfRb1jQ6786lyQAbM2Ijbgl5dgloAAAA="
  },
  "/projects/project-14.webp": {
    "width": 1080,
    "height": 811,
    "blurDataURL": "data:image/webp;base64,UklGRmIAAABXRUJQVlA4IFYAAAAwAgCdASoQAAwAAwBSJaACdADRDTIz+5qoAAD+2ArnP9i7vKz5k8oS6Sxu7oYAJJeqpNVPmm0gaavrARcmZMBvmpWN3Hjh3IE3Io4Jg9f4K8SJz2uAAA=="
  },
  "/projects/project-15.webp": {
    "width": 960,
    "height": 721,
    "blurDataURL": "data:image/webp;base64,UklGRl4AAABXRUJQVlA4IFIAAADwAQCdASoQAAwAAwBSJYgCdAEO1DLypZgA/uuUkuFeuPsdOiPje2rmoO9o7dfBdkAeCLsYuTWWgntphUq9LKIuiHjchOHlQmXhaaLDU8muAAAA"
  },
  "/projects/project-16.webp": {
    "width": 960,
    "height": 721,
    "blurDataURL": "data:image/webp;base64,UklGRkoAAABXRUJQVlA4ID4AAADQAQCdASoQAAwAAwBSJbACdAEQ74iwAAD8j765EQ/QxEAJtN26EsJt1tfZgChVEW/S9uvbvI7vNS4xe8zoAA=="
  },
  "/projects/project-17.webp": {
    "width": 1600,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRkoAAABXRUJQVlA4ID4AAACwAQCdASoQAAwAAwBSJZwAApCZIt9gAP7b6z9WHX4yhAW+BloU9HD2MKyMG8eBinCIbCRsf8nEIccLKCgAAA=="
  },
  "/projects/project-18.webp": {
    "width": 1103,
    "height": 563,
    "blurDataURL": "data:image/webp;base64,UklGRlIAAABXRUJQVlA4IEYAAAAQAgCdASoQAAgAAwBSJYgCdAELZZE4ztiAAM4QkaQpubL7wkEdvFsQkDZxZf/U0LCIGvRn75YpS3F26FiRW+Moz/ihVUIA"
  },
  "/projects/project-19.webp": {
    "width": 1043,
    "height": 560,
    "blurDataURL": "data:image/webp;base64,UklGRlYAAABXRUJQVlA4IEoAAAAQAgCdASoQAAkAAwBSJZQC7AEAHbGq+rYAAOEcBfv2Fe/HkOga46bAb4zh3/h80k3z/BqvT1p0nHoz2sxWJJ0XCK1p2vR4UUAAAA=="
  },
  "/projects/project-20.webp": {
    "width": 1280,
    "height": 960,
    "blurDataURL": "data:image/webp;base64,UklGRkgAAABXRUJQVlA4IDwAAADwAQCdASoQAAwAAwBSJYwCdAEUot5o2gAA/vIWj1W34o2cB7AUMaegXfqk5sutwect31lWjN59FezQAAA="
  },
  "/projects/project-21.webp": {
    "width": 1035,
    "height": 492,
    "blurDataURL": "data:image/webp;base64,UklGRkgAAABXRUJQVlA4IDwAAADwAQCdASoQAAgAAwBSJQBOgCLvzLwfxIAA/eOV65dNQr23aaSTtaFoLJnK/Pdi7uQo2/lVzfu4gcOUgAA="
  },
  "/projects/project-22.webp": {
    "width": 1048,
    "height": 514,
    "blurDataURL": "data:image/webp;base64,UklGRkwAAABXRUJQVlA4IEAAAACQAQCdASoQAAgAAwBSJQBOgB6FKkAA3QJXwUP0ZNzx8Fcp1P0S5H8YV5OOdZxXL0sTW2uRk0itaiTwrKQeAAAA"
  },
  "/projects/project-23.webp": {
    "width": 1599,
    "height": 899,
    "blurDataURL": "data:image/webp;base64,UklGRkIAAABXRUJQVlA4IDYAAACwAQCdASoQAAkAAwBSJZwAAptp4nzAAP7h8FyCxfDcvU1MFcB0Jcxd6zO6CibcS/IcaxrwAAA="
  },
  "/projects/project-24.webp": {
    "width": 1083,
    "height": 551,
    "blurDataURL": "data:image/webp;base64,UklGRkoAAABXRUJQVlA4ID4AAADQAQCdASoQAAgAAwBSJYwCdADcfu10AAD+8HvQCeH1uPXo9qUfJiNEJb09NaicGTA4vDCAuoMP61KyJFgAAA=="
  },
  "/projects/project-25.webp": {
    "width": 1600,
    "height": 724,
    "blurDataURL": "data:image/webp;base64,UklGRk4AAABXRUJQVlA4IEIAAACwAQCdASoQAAcAAwBSJZQCw7CyPamAAP6TxQNDKJVz4i9RvFGiRzbpGUTfxQbE3p08tJIB3zcZhOZTL2oJArlIIAA="
  },
  "/projects/project-26.webp": {
    "width": 724,
    "height": 1600,
    "blurDataURL": "data:image/webp;base64,UklGRlAAAABXRUJQVlA4IEQAAAAwAgCdASoHABAAAwBSJYwCdAEUpWJQ05s6AAD+1thOyPKGXOWAeppuM20azryEiRHV9HgT7182JGVRgoCaOoPV7EQAAA=="
  },
  "/projects/project-27.webp": {
    "width": 1280,
    "height": 591,
    "blurDataURL": "data:image/webp;base64,UklGRk4AAABXRUJQVlA4IEIAAADQAQCdASoQAAcAAwBSJQBOgBt0sJF0kAD2v5J2kVz8s0FZLnclKN8DBoc2zI0XHRAwo2yaJVxnkjaO4k5hmYiEiAA="
  },
  "/projects/project-28.webp": {
    "width": 1100,
    "height": 553,
    "blurDataURL": "data:image/webp;base64,UklGRkoAAABXRUJQVlA4ID4AAACwAQCdASoQAAgAAwBSJZwAAfMYpvrwAP7ycfBc8EvfRhEvj3Bdr63C/0+7+h4JRIuTgoynGoThsHQyzpAAAA=="
  },
  "/projects/project-29.webp": {
    "width": 1280,
    "height": 960,
    "blurDataURL": "data:image/webp;base64,UklGRkgAAABXRUJQVlA4IDwAAAAQAgCdASoQAAwAAwBSJZQCdAEKtEUE+c+AAP5NDU28EdiuhCtZx3I8VPci436S+AbgKfMy84Xw2qqAAAA="
  },
  "/projects/project-30.webp": {
    "width": 1086,
    "height": 504,
    "blurDataURL": "data:image/webp;base64,UklGRjwAAABXRUJQVlA4IDAAAADwAQCdASoQAAcAAwBSJYwCdAEQD6wszgAA/sYHI00UGKCpT24209BpPuvrPEgAAAA="
  },
  "/projects/project-31.webp": {
    "width": 1600,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRkwAAABXRUJQVlA4IEAAAADQAQCdASoQAAwAAwBSJQBdg7QAMgjzIAD++JM0KSjoAz++qfBeFchrH6Gk1ahlc1eVGF6fUVEYFSyzbt0+AAAA"
  },
  "/projects/project-32.webp": {
    "width": 1280,
    "height": 960,
    "blurDataURL": "data:image/webp;base64,UklGRlAAAABXRUJQVlA4IEQAAADQAQCdASoQAAwAAwBSJQBOgB6iMXpMQAD78yqUadlMH8rhX/Ny/XBednBc0AkLrfy9NlnTHJAmGkM/Poxir5UhyAAAAA=="
  },
  "/projects/project-33.webp": {
    "width": 810,
    "height": 1440,
    "blurDataURL": "data:image/webp;base64,UklGRlgAAABXRUJQVlA4IEwAAADwAQCdASoJABAAAwBSJZgCdAELU0SCDHAA/vVLmVGkX33rw9O0wy+2CQ+Z7BiowJw73hIj3kXGP5/m7/otyI1kMj16T6uS2hz0QAAA"
  },
  "/projects/project-34.webp": {
    "width": 1440,
    "height": 1080,
    "blurDataURL": "data:image/webp;base64,UklGRlYAAABXRUJQVlA4IEoAAADwAQCdASoQAAwAAwBSJQBOgCE86vqasAAA+Cw3MEYjMhxMEu+Q/uQ3uv0l/m0d7cpLUxx7t1OJbaOxsY8H6z4n93yr4KBt84AAAA=="
  },
  "/projects/project-35.webp": {
    "width": 960,
    "height": 721,
    "blurDataURL": "data:image/webp;base64,UklGRlgAAABXRUJQVlA4IEwAAAAwAgCdASoQAAwAAwBSJZQCdAEO3sj1tU92AADiAzwaB0mOh60cF/xWqMkAygEcnilbtyFRbrIq16qmoEiKbNfagBFG6pkTZJwYAAAA"
  },
  "/projects/project-36.webp": {
    "width": 720,
    "height": 960,
    "blurDataURL": "data:image/webp;base64,UklGRkwAAABXRUJQVlA4IEAAAADwAQCdASoMABAAAwBSJQBOgCFqC2BQx4AA/vAaiNYaFjtdIyFzk8Vr60Km1TuLxI8TrinwnjOGpmJtAkXmSAAA"
  },
  "/projects/project-37.webp": {
    "width": 960,
    "height": 720,
    "blurDataURL": "data:image/webp;base64,UklGRkgAAABXRUJQVlA4IDwAAADwAQCdASoQAAwAAwBSJZQCw7EPfvNkfzYA/uza1TDKLYhEz+lBQPDWuSMs2RORGjzq+8tLm/ySAegAAAA="
  },
  "/projects/project-38.webp": {
    "width": 960,
    "height": 720,
    "blurDataURL": "data:image/webp;base64,UklGRlQAAABXRUJQVlA4IEgAAADQAQCdASoQAAwAAwBSJYgCdAD7JGj+sAD+sYT3TCE/2hB8JPxop+b4dLTBnrl7usTN50MSN+3q6FMPGgdbWtnQyB3QtRwAAAA="
  },
  "/projects/project-39.webp": {
    "width": 960,
    "height": 721,
    "blurDataURL": "data:image/webp;base64,UklGRmIAAABXRUJQVlA4IFYAAAAQAgCdASoQAAwAAwBSJagCdADJ/UOTbTVwAPkStzXDsEUGTvXbJdyKty2cms95U2wH08zourjqfBK/1xWoCRKotEuGMKTF+UmPzUzERjTu5Us4FRoAAA=="
  },
  "/projects/project-40.webp": {
    "width": 960,
    "height": 540,
    "blurDataURL": "data:image/webp;base64,UklGRkgAAABXRUJQVlA4IDwAAADwAQCdASoQAAkAAwBSJYwC7AEOwWCuGcAA/I+SmlxASyk+Ah/0ydVjgrRo6c7WX5LJxKYwzYNpb/ZwAAA="
  },
  "/projects/project-41.webp": {
    "width": 960,
    "height": 720,
    "blurDataURL": "data:image/webp;base64,UklGRlIAAABXRUJQVlA4IEYAAAAQAgCdASoQAAwAAwBSJQBOgCFw5mnpH3bAAP71Fz4xSwGDLJMS6HVt2i4GE/lkAIt1bhv+l4O9FcW2lhfEcD5HNeO8AAAA"
  },
  "/projects/project-42.webp": {
    "width": 960,
    "height": 721,
    "blurDataURL": "data:image/webp;base64,UklGRkYAAABXRUJQVlA4IDoAAADwAQCdASoQAAwAAwBSJZwCdAEVKBL+7AAA/sX9kLSthtbnIqnw/rbOJPgjXL46Ey/br2TBsjDOAAAA"
  },
  "/projects/project-43.webp": {
    "width": 1086,
    "height": 562,
    "blurDataURL": "data:image/webp;base64,UklGRkYAAABXRUJQVlA4IDoAAADQAQCdASoQAAgAAwBSJYwCdAEOlWsdjAD+8Bt0CuZJmJ05a54j/byH9YcwFb4BJeBQBFnccLQGgAAA"
  },
  "/projects/project-44.webp": {
    "width": 1440,
    "height": 810,
    "blurDataURL": "data:image/webp;base64,UklGRk4AAABXRUJQVlA4IEIAAADQAQCdASoQAAkAAwBSJQBdgB8mMu0RIAD+7OGf1oPjBebrHzdpZ8Ray/Z/VYkiA3CjYk0ZMTOusjIeDps2eXzVhAA="
  },
  "/projects/project-45.webp": {
    "width": 1440,
    "height": 1080,
    "blurDataURL": "data:image/webp;base64,UklGRlwAAABXRUJQVlA4IFAAAABQAgCdASoQAAwAAwBSJZwCsAEPh9UrJQnPOAAA/f06Pf0Z3GnYM6jo3dnIVD+Dfzwc8y3xFcD2II82FpCk/bcoF4g8iD9WhgSzga+0owAAAA=="
  },
  "/projects/project-46.webp": {
    "width": 1440,
    "height": 810,
    "blurDataURL": "data:image/webp;base64,UklGRkwAAABXRUJQVlA4IEAAAADwAQCdASoQAAkAAwBSJQBOgCG5W30nvuAA/uAJyUiGHvsHZxcLy2dPCQuT8P5wA3CMUieKPSipxa+QeZxieAAA"
  },
  "/projects/project-47.webp": {
    "width": 1440,
    "height": 1080,
    "blurDataURL": "data:image/webp;base64,UklGRloAAABXRUJQVlA4IE4AAADwAQCdASoQAAwAAwBSJZgCdADhQpOT79AA+pwYkS/TCU56gHZ1cZ0Yokm2j55fk9SdDVA0LXM6TNW5ZTezr7ywl/n7xrcJe5atHGbbgAA="
  },
  "/projects/project-48.webp": {
    "width": 1440,
    "height": 1081,
    "blurDataURL": "data:image/webp;base64,UklGRl4AAABXRUJQVlA4IFIAAAAQAgCdASoQAAwAAwBSJaACdADdtOZFg84AAP7e7Eu4R1OWKS/IBQ3MWn6QpU6qp+F+Ilky2DQpt2jf7X5bSWXlcNTIcB0OtrrGeUstTtfFFgAA"
  },
  "/projects/project-49.webp": {
    "width": 960,
    "height": 720,
    "blurDataURL": "data:image/webp;base64,UklGRkwAAABXRUJQVlA4IEAAAADwAQCdASoQAAwAAwBSJZQCdAEN/hjSZBAA/u4/NEZhEyqySKH7uVmrWfE5Qt9hBgH7OKPrYrDf6NyOk5CCgAAA"
  },
  "/projects/project-50.webp": {
    "width": 960,
    "height": 721,
    "blurDataURL": "data:image/webp;base64,UklGRkQAAABXRUJQVlA4IDgAAADwAQCdASoQAAwAAwBSJYwCdAED3kPKEAAA/q+XPOy9GhcvdcQ345qol5IzqPlXnNFPMgzJoORgAA=="
  },
  "/projects/project-51.webp": {
    "width": 1083,
    "height": 539,
    "blurDataURL": "data:image/webp;base64,UklGRk4AAABXRUJQVlA4IEIAAADQAQCdASoQAAgAAwBSJYwCdAC3En/qAAD7pfCaHap886uhYG6gr5YAXjmt8ZuzXRsXGgvc3C++Zf2zpDTuZxfgAAA="
  },
  "/projects/project-52.webp": {
    "width": 1114,
    "height": 543,
    "blurDataURL": "data:image/webp;base64,UklGRkIAAABXRUJQVlA4IDYAAACwAQCdASoQAAgAAwBSJZQAAidGffHgAP68R947pfs5TMpxKPRjbpPESapYZJpeE8qE781gAAA="
  },
  "/projects/project-53.webp": {
    "width": 1114,
    "height": 506,
    "blurDataURL": "data:image/webp;base64,UklGRkgAAABXRUJQVlA4IDwAAAAQAgCdASoQAAcAAwBSJYgCdH8AFjEXUAoAAP7t6hyomTmE4DOr7sAPFG2ta+lvQDFc3BKURB+p1bwAAAA="
  },
  "/projects/project-54.webp": {
    "width": 1114,
    "height": 549,
    "blurDataURL": "data:image/webp;base64,UklGRlQAAABXRUJQVlA4IEgAAACwAQCdASoQAAgAAwBSJQBOgBrbHD1gAP7N21rBuG4zrntxjC5KK2XGue2/C2rtpsSBkNRv2GUcY4+EDvBHnsabXIZ9hP6QAAA="
  },
  "/projects/project-55.webp": {
    "width": 1600,
    "height": 1204,
    "blurDataURL": "data:image/webp;base64,UklGRkYAAABXRUJQVlA4IDoAAADwAQCdASoQAAwAAwBSJQBOgCHw3rMDWAAA/pR2iJaZ69fL6eQXOWh2twRpILxam6t7iKKUgcOuVCQA"
  },
  "/projects/project-56.webp": {
    "width": 1152,
    "height": 519,
    "blurDataURL": "data:image/webp;base64,UklGRkwAAABXRUJQVlA4IEAAAADwAQCdASoQAAcAAwBSJYgCdAD0t1cn2KAA+GNyzks3c80+y1pkebt/gBMmuQRToZHxOz4TgfFycbtedwA18AAA"
  },
  "/projects/project-57.webp": {
    "width": 1600,
    "height": 716,
    "blurDataURL": "data:image/webp;base64,UklGRkAAAABXRUJQVlA4IDQAAADwAQCdASoQAAcAAwBSJYwCdAEOQb2hUAAA9kZGIQmYsFhJOSF2/B5FHjwry8M9p1QFqUAA"
  },
  "/projects/project-58.webp": {
    "width": 1600,
    "height": 900,
    "blurDataURL": "data:image/webp;base64,UklGRkYAAABXRUJQVlA4IDoAAACwAQCdASoQAAkAAwBSJQBfnBtmFGQwAP7zgfMaYaehe9T/etORynGmUnKF4yFwDN324l1ri0v4AAAA"
  },
  "/service1.png": {
    "width": 1672,
    "height": 941,
    "blurDataURL": "data:image/webp;base64,UklGRlQAAABXRUJQVlA4IEgAAADwAQCdASoQAAkAAwBSJYwCsADOeECSlgAA/vED8fRgOtzbmDf3pYvImZz5x8sciN5AynjwEXt7Lm67ULYP+ZyzexjnoCFIAAA="
  },
  "/service2.png": {
    "width": 1672,
    "height": 941,
    "blurDataURL": "data:image/webp;base64,UklGRlIAAABXRUJQVlA4IEYAAACwAQCdASoQAAkAAwBSJQBOgB3uD+DwAP7p427NoZMN4A4jctkqdumQmpwP+jn6ycjovp90ZJlPgYr6H+qTmB4TaE3QgAAA"
  },
  "/service3.png": {
    "width": 1672,
    "height": 941,
    "blurDataURL": "data:image/webp;base64,UklGRlgAAABXRUJQVlA4IEwAAAAQAgCdASoQAAkAAwBSJZACdADpLv4Zr+YAAP7p4w7xKyf162cYDc00pXIkiK3JTi5irPOUNlYYPl7u0EXjcsAAC0d0CiLagKNKAAAA"
  },
  "/service4.png": {
    "width": 1671,
    "height": 941,
    "blurDataURL": "data:image/webp;base64,UklGRlIAAABXRUJQVlA4IEYAAAAQAgCdASoQAAkAAwBSJYgCdAEXb2yRpaQAAP7p401K/GxK8t7N03PPfCJpYIXArk3j77TKLK/0CUvLAAAs1ZbAGBAe6AAA"
  },
  "/service5.png": {
    "width": 1671,
    "height": 941,
    "blurDataURL": "data:image/webp;base64,UklGRlgAAABXRUJQVlA4IEwAAACwAQCdASoQAAkAAwBSJaACdADQJeqAAP7p7sealE9RLBUZ+evMGNj8td3CGkQRT0DSVu0KUTkJNzIJzQgxLjAUIEl0RbVK8+pVKgAA"
  },
  "/aboutus-indhu-v2.png": {
    "width": 1672,
    "height": 941,
    "blurDataURL": "data:image/webp;base64,UklGRmQAAABXRUJQVlA4IFgAAAAQAgCdASoQAAkAAwBSJbACdAEWhPdKVswAAN/NbyhYwE9/FwFd/jl6wBxmNQGJDlgnmFQbLgpgzrRNfVNmnQNdxV2KoBX4xMVZE3qI3sOOOj8dq44iEiAA"
  },
  "/1stpageprojects.png": {
    "width": 1448,
    "height": 1086,
    "blurDataURL": "data:image/webp;base64,UklGRlgAAABXRUJQVlA4IEwAAAAQAgCdASoQAAwAAwBSJagCdAEfUeC7h3KAAP2cTFkAfN/uaMydxjw0X0pxvXolFg1FMhLEB4YMh87ttgHaujb58qaXT4R3ZwDJNeAA"
  }
};
