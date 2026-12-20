'use strict';
'require baseclass';
'require ui';
'require rpc';

/*
 * CoreNet theme for LuCI - menu, search palette, page help, FA/EN switch,
 * theme switch and the home dashboard.
 * Copyright 2026 PluS98 - https://corenetbase.com - Apache-2.0
 */

/* icons: Iconoir (https://iconoir.com, MIT) - regular set, stroke 1.5 */
const ICON = {
	status: '<path d="M3 12H6L9 3L15 21L18 12H21"/>',
	system: '<path d="M8 15.4V8.6C8 8.26863 8.26863 8 8.6 8H15.4C15.7314 8 16 8.26863 16 8.6V15.4C16 15.7314 15.7314 16 15.4 16H8.6C8.26863 16 8 15.7314 8 15.4Z"/><path d="M20 4.6V19.4C20 19.7314 19.7314 20 19.4 20H4.6C4.26863 20 4 19.7314 4 19.4V4.6C4 4.26863 4.26863 4 4.6 4H19.4C19.7314 4 20 4.26863 20 4.6Z"/><path d="M17 4V2"/><path d="M12 4V2"/><path d="M7 4V2"/><path d="M7 20V22"/><path d="M12 20V22"/><path d="M17 20V22"/><path d="M20 17H22"/><path d="M20 12H22"/><path d="M20 7H22"/><path d="M4 17H2"/><path d="M4 12H2"/><path d="M4 7H2"/>',
	services: '<path d="M14 20.4V14.6C14 14.2686 14.2686 14 14.6 14H20.4C20.7314 14 21 14.2686 21 14.6V20.4C21 20.7314 20.7314 21 20.4 21H14.6C14.2686 21 14 20.7314 14 20.4Z"/><path d="M3 20.4V14.6C3 14.2686 3.26863 14 3.6 14H9.4C9.73137 14 10 14.2686 10 14.6V20.4C10 20.7314 9.73137 21 9.4 21H3.6C3.26863 21 3 20.7314 3 20.4Z"/><path d="M14 9.4V3.6C14 3.26863 14.2686 3 14.6 3H20.4C20.7314 3 21 3.26863 21 3.6V9.4C21 9.73137 20.7314 10 20.4 10H14.6C14.2686 10 14 9.73137 14 9.4Z"/><path d="M3 9.4V3.6C3 3.26863 3.26863 3 3.6 3H9.4C9.73137 3 10 3.26863 10 3.6V9.4C10 9.73137 9.73137 10 9.4 10H3.6C3.26863 10 3 9.73137 3 9.4Z"/>',
	network: '<rect x="3" y="2" width="7" height="5" rx="0.6"/><rect x="8.5" y="17" width="7" height="5" rx="0.6"/><rect x="14" y="2" width="7" height="5" rx="0.6"/><path d="M6.5 7V10.5C6.5 11.6046 7.39543 12.5 8.5 12.5H15.5C16.6046 12.5 17.5 11.6046 17.5 10.5V7"/><path d="M12 12.5V17"/>',
	shield: '<path d="M5 18L3.13036 4.91253C3.05646 4.39524 3.39389 3.91247 3.90398 3.79912L11.5661 2.09641C11.8519 2.03291 12.1481 2.03291 12.4339 2.09641L20.096 3.79912C20.6061 3.91247 20.9435 4.39524 20.8696 4.91252L19 18C18.9293 18.495 18.5 21.5 12 21.5C5.5 21.5 5.07071 18.495 5 18Z"/>',
	disk: '<path d="M5 12V18C5 18 5 21 12 21C19 21 19 18 19 18V12"/><path d="M5 6V12C5 12 5 15 12 15C19 15 19 12 19 12V6"/><path d="M12 3C19 3 19 6 19 6C19 6 19 9 12 9C5 9 5 6 5 6C5 6 5 3 12 3Z"/>',
	chart: '<path d="M20 20H4V4"/><path d="M4 16.5L12 9L15 12L19.5 7.5"/>',
	box: '<path d="M2.6954 7.18536L11.6954 11.1854L12.3046 9.81464L3.3046 5.81464L2.6954 7.18536ZM12.75 21.5V10.5H11.25V21.5H12.75ZM12.3046 11.1854L21.3046 7.18536L20.6954 5.81464L11.6954 9.81464L12.3046 11.1854Z" fill="currentColor"/><path d="M3 17.1101V6.88992C3 6.65281 3.13964 6.43794 3.35632 6.34164L11.7563 2.6083C11.9115 2.53935 12.0885 2.53935 12.2437 2.6083L20.6437 6.34164C20.8604 6.43794 21 6.65281 21 6.88992V17.1101C21 17.3472 20.8604 17.5621 20.6437 17.6584L12.2437 21.3917C12.0885 21.4606 11.9115 21.4606 11.7563 21.3917L3.35632 17.6584C3.13964 17.5621 3 17.3472 3 17.1101Z"/><path d="M7.5 4.5L16.1437 8.34164C16.3604 8.43794 16.5 8.65281 16.5 8.88992V12.5"/>',
	signal: '<path d="M17.5 8C17.5 8 19 9.5 19 12C19 14.5 17.5 16 17.5 16"/><path d="M20.5 5C20.5 5 23 7.5 23 12C23 16.5 20.5 19 20.5 19"/><path d="M6.5 8C6.5 8 5 9.5 5 12C5 14.5 6.5 16 6.5 16"/><path d="M3.5 5C3.5 5 1 7.5 1 12C1 16.5 3.5 19 3.5 19"/><path d="M12 13C12.5523 13 13 12.5523 13 12C13 11.4477 12.5523 11 12 11C11.4477 11 11 11.4477 11 12C11 12.5523 11.4477 13 12 13Z" fill="currentColor"/>',
	home: '<path d="M17 21H7C4.79086 21 3 19.2091 3 17V10.7076C3 9.30887 3.73061 8.01175 4.92679 7.28679L9.92679 4.25649C11.2011 3.48421 12.7989 3.48421 14.0732 4.25649L19.0732 7.28679C20.2694 8.01175 21 9.30887 21 10.7076V17C21 19.2091 19.2091 21 17 21Z"/><path d="M9 17H15"/>',
	route: '<path d="M18 16.5V3M18 3L21.5 6.5M18 3L14.5 6.5"/><path d="M18 16.5C18 18.433 16.433 20 14.5 20C12.567 20 11 18.433 11 16.5V7.5"/><path d="M11 7.5C11 5.567 9.433 4 7.5 4C5.567 4 4 5.567 4 7.5V19.5"/>',
	flame: '<path d="M8 18C8 20.4148 9.79086 21 12 21C15.7587 21 17 18.5 14.5 13.5C11 18 10.5 11 11 9C9.5 12 8 14.8177 8 18Z"/><path d="M12 21C17.0495 21 20 18.0956 20 13.125C20 8.15444 12 3 12 3C12 3 4 8.15444 4 13.125C4 18.0956 6.95054 21 12 21Z"/>',
	log: '<path d="M6 6L14 6"/><path d="M6 10H18"/><path d="M13 14L18 14"/><path d="M13 18L18 18"/><path d="M2 21.4V2.6C2 2.26863 2.26863 2 2.6 2H18.2515C18.4106 2 18.5632 2.06321 18.6757 2.17574L21.8243 5.32426C21.9368 5.43679 22 5.5894 22 5.74853V21.4C22 21.7314 21.7314 22 21.4 22H2.6C2.26863 22 2 21.7314 2 21.4Z"/><path d="M6 18V14H9V18H6Z"/><path d="M18 2V5.4C18 5.73137 18.2686 6 18.6 6H22"/>',
	list: '<path d="M8 6L20 6"/><path d="M4 6.01L4.01 5.99889"/><path d="M4 12.01L4.01 11.9989"/><path d="M4 18.01L4.01 17.9989"/><path d="M8 12L20 12"/><path d="M8 18L20 18"/>',
	wifi: '<path d="M12 19.51L12.01 19.4989"/><path d="M2 8C8 3.5 16 3.5 22 8"/><path d="M5 12C9 9 15 9 19 12"/><path d="M8.5 15.5C10.7504 14.1 13.2498 14.0996 15.5001 15.5"/>',
	lock: '<path d="M16 12H17.4C17.7314 12 18 12.2686 18 12.6V19.4C18 19.7314 17.7314 20 17.4 20H6.6C6.26863 20 6 19.7314 6 19.4V12.6C6 12.2686 6.26863 12 6.6 12H8M16 12V8C16 6.66667 15.2 4 12 4C8.8 4 8 6.66667 8 8V12M16 12H8"/>',
	terminal: '<path d="M13 17H20"/><path d="M5 7L10 12L5 17"/>',
	key: '<path d="M10 12C10 14.2091 8.20914 16 6 16C3.79086 16 2 14.2091 2 12C2 9.79086 3.79086 8 6 8C8.20914 8 10 9.79086 10 12ZM10 12H22V15"/><path d="M18 12V15"/>',
	globe: '<path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"/><path d="M2.5 12.5L8 14.5L7 18L8 21"/><path d="M17 20.5L16.5 18L14 17V13.5L17 12.5L21.5 13"/><path d="M19 5.5L18.5 7L15 7.5V10.5L17.5 9.5H19.5L21.5 10.5"/><path d="M2.5 10.5L5 8.5L7.5 8L9.5 5L8.5 3"/>',
	package: '<path d="M20 5.99999L20 18C20 19.1046 19.1046 20 18 20H6C4.89543 20 4 19.1046 4 18V6C4 4.89543 4.89543 4 6 4H18C19.1045 4 19.9999 4.89543 20 5.99999Z"/><path d="M12 9V4"/>',
	play: '<path d="M6.90588 4.53682C6.50592 4.2998 6 4.58808 6 5.05299V18.947C6 19.4119 6.50592 19.7002 6.90588 19.4632L18.629 12.5162C19.0211 12.2838 19.0211 11.7162 18.629 11.4838L6.90588 4.53682Z"/>',
	clock: '<path d="M12 6L12 12L18 12"/><path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"/>',
	upgrade: '<path d="M12 16V8M12 8L15.5 11.5M12 8L8.5 11.5"/><path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"/>',
	bulb: '<path d="M9 18H15"/><path d="M10 21H14"/><path d="M9.00082 15C9.00098 13 8.50098 12.5 7.50082 11.5C6.50067 10.5 6.02422 9.48689 6.00082 8C5.95284 4.95029 8.00067 3 12.0008 3C16.001 3 18.0488 4.95029 18.0008 8C17.9774 9.48689 17.5007 10.5 16.5008 11.5C15.501 12.5 15.001 13 15.0008 15"/>',
	save: '<path d="M3 19V5C3 3.89543 3.89543 3 5 3H16.1716C16.702 3 17.2107 3.21071 17.5858 3.58579L20.4142 6.41421C20.7893 6.78929 21 7.29799 21 7.82843V19C21 20.1046 20.1046 21 19 21H5C3.89543 21 3 20.1046 3 19Z"/><path d="M8.6 9H15.4C15.7314 9 16 8.73137 16 8.4V3.6C16 3.26863 15.7314 3 15.4 3H8.6C8.26863 3 8 3.26863 8 3.6V8.4C8 8.73137 8.26863 9 8.6 9Z"/><path d="M6 13.6V21H18V13.6C18 13.2686 17.7314 13 17.4 13H6.6C6.26863 13 6 13.2686 6 13.6Z"/>',
	power: '<path d="M12 7V17"/><path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"/>',
	rocket: '<path d="M16.0614 10.4037L14 17L10 17L7.93865 10.4037C7.35085 8.52273 7.72417 6.47307 8.93738 4.92015L11.5272 1.6052C11.7674 1.29772 12.2326 1.29772 12.4728 1.6052L15.0626 4.92015C16.2758 6.47307 16.6491 8.52273 16.0614 10.4037Z"/><path d="M10 20C10 22 12 23 12 23C12 23 14 22 14 20"/><path d="M8.5 12.5C5 15 7 19 7 19L10 17"/><path d="M15.9312 12.5C19.4312 15 17.4312 19 17.4312 19L14.4312 17"/><path d="M12 11C10.8954 11 10 10.1046 10 9C10 7.89543 10.8954 7 12 7C13.1046 7 14 7.89543 14 9C14 10.1046 13.1046 11 12 11Z"/>',
	link: '<path d="M14 11.9976C14 9.5059 11.683 7 8.85714 7C8.52241 7 7.41904 7.00001 7.14286 7.00001C4.30254 7.00001 2 9.23752 2 11.9976C2 14.376 3.70973 16.3664 6 16.8714C6.36756 16.9525 6.75006 16.9952 7.14286 16.9952"/><path d="M10 11.9976C10 14.4893 12.317 16.9952 15.1429 16.9952C15.4776 16.9952 16.581 16.9952 16.8571 16.9952C19.6975 16.9952 22 14.7577 22 11.9976C22 9.6192 20.2903 7.62884 18 7.12383C17.6324 7.04278 17.2499 6.99999 16.8571 6.99999"/>',
	sliders: '<path d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z"/><path d="M19.6224 10.3954L18.5247 7.7448L20 6L18 4L16.2647 5.48295L13.5578 4.36974L12.9353 2H10.981L10.3491 4.40113L7.70441 5.51596L6 4L4 6L5.45337 7.78885L4.3725 10.4463L2 11V13L4.40111 13.6555L5.51575 16.2997L4 18L6 20L7.79116 18.5403L10.397 19.6123L11 22H13L13.6045 19.6132L16.2551 18.5155C16.6969 18.8313 18 20 18 20L20 18L18.5159 16.2494L19.6139 13.598L21.9999 12.9772L22 11L19.6224 10.3954Z"/>',
	search: '<path d="M17 17L21 21"/><path d="M3 11C3 15.4183 6.58172 19 11 19C13.213 19 15.2161 18.1015 16.6644 16.6493C18.1077 15.2022 19 13.2053 19 11C19 6.58172 15.4183 3 11 3C6.58172 3 3 6.58172 3 11Z"/>',
	users: '<path d="M1 20V19C1 15.134 4.13401 12 8 12V12C11.866 12 15 15.134 15 19V20"/><path d="M13 14V14C13 11.2386 15.2386 9 18 9V9C20.7614 9 23 11.2386 23 14V14.5"/><path d="M8 12C10.2091 12 12 10.2091 12 8C12 5.79086 10.2091 4 8 4C5.79086 4 4 5.79086 4 8C4 10.2091 5.79086 12 8 12Z"/><path d="M18 9C19.6569 9 21 7.65685 21 6C21 4.34315 19.6569 3 18 3C16.3431 3 15 4.34315 15 6C15 7.65685 16.3431 9 18 9Z"/>',
	server: '<path d="M6 18.01L6.01 17.9989"/><path d="M6 6.01L6.01 5.99889"/><path d="M2 9.4V2.6C2 2.26863 2.26863 2 2.6 2H21.4C21.7314 2 22 2.26863 22 2.6V9.4C22 9.73137 21.7314 10 21.4 10H2.6C2.26863 10 2 9.73137 2 9.4Z"/><path d="M2 21.4V14.6C2 14.2686 2.26863 14 2.6 14H21.4C21.7314 14 22 14.2686 22 14.6V21.4C22 21.7314 21.7314 22 21.4 22H2.6C2.26863 22 2 21.7314 2 21.4Z"/>',
	tunnel: '<path d="M21 20L3 14"/><path d="M16 10V11"/><path d="M12 9V10"/><path d="M8 8V9"/><path d="M3 21H21V12C21 9.61305 20.0518 7.32387 18.364 5.63604C16.6761 3.94821 14.3869 3 12 3C9.61305 3 7.32387 3.94821 5.63604 5.63604C3.94821 7.32387 3 9.61305 3 12V21Z"/>',
	plug: '<path d="M12 13.1538V21"/><path d="M17 8.38452V11.1538C17 12.2583 16.1046 13.1538 15 13.1538H9C7.89543 13.1538 7 12.2583 7 11.1538V8.38452C7 7.27995 7.89543 6.38452 9 6.38452H15C16.1046 6.38452 17 7.27995 17 8.38452Z"/><path d="M15.3334 6.38462V3"/><path d="M8.66663 6.38462V3"/>',
	ethernet: '<path d="M12 13.1538V21"/><path d="M17 8.38452V11.1538C17 12.2583 16.1046 13.1538 15 13.1538H9C7.89543 13.1538 7 12.2583 7 11.1538V8.38452C7 7.27995 7.89543 6.38452 9 6.38452H15C16.1046 6.38452 17 7.27995 17 8.38452Z"/><path d="M15.3334 6.38462V3"/><path d="M8.66663 6.38462V3"/>',
	switch: '<rect x="2" y="21" width="7" height="5" rx="0.6" transform="rotate(-90 2 21)"/><rect x="17" y="15.5" width="7" height="5" rx="0.6" transform="rotate(-90 17 15.5)"/><rect x="2" y="10" width="7" height="5" rx="0.6" transform="rotate(-90 2 10)"/><path d="M7 17.5H10.5C11.6046 17.5 12.5 16.6046 12.5 15.5V8.5C12.5 7.39543 11.6046 6.5 10.5 6.5H7"/><path d="M12.5 12H17"/>',
	dns: '<path d="M22 13V12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 14.2514 2.74446 16.3286 4 18"/><path d="M13 2.04883C13 2.04883 16 5.99945 16 11.9994V12.9995"/><path d="M11 2.04883C11 2.04883 8 5.99945 8 11.9994V12.9995"/><path d="M2.62988 15.5H4"/><path d="M2.62988 8.5H21.3706"/><path d="M7 22V16H8C9.10457 16 10 16.8954 10 18V20C10 21.1046 9.10457 22 8 22H7Z"/><path d="M13 22L13 16L16 22V16"/><path d="M19 22H21C21.8284 22 22.5 21.3284 22.5 20.5V20.5C22.5 19.6716 21.8284 19 21 19H20.5C19.6716 19 19 18.3284 19 17.5V17.5C19 16.6716 19.6716 16 20.5 16H22"/>',
	activity: '<path d="M12 4L12 8"/><path d="M4 8L6.5 10.5"/><path d="M17.5 10.5L20 8"/><path d="M3 17H6"/><path d="M12 17L13 11"/><path d="M18 17H21"/><path d="M8.5 20.001H4C2.74418 18.3295 2 16.2516 2 14C2 8.47715 6.47715 4 12 4C17.5228 4 22 8.47715 22 14C22 16.2516 21.2558 18.3295 20 20.001L15.5 20"/><path d="M12 23C13.6569 23 15 21.6569 15 20C15 18.3431 13.6569 17 12 17C10.3431 17 9 18.3431 9 20C9 21.6569 10.3431 23 12 23Z"/>',
	star: '<path d="M8.58737 8.23597L11.1849 3.00376C11.5183 2.33208 12.4817 2.33208 12.8151 3.00376L15.4126 8.23597L21.2215 9.08017C21.9668 9.18848 22.2638 10.0994 21.7243 10.6219L17.5217 14.6918L18.5135 20.4414C18.6409 21.1798 17.8614 21.7428 17.1945 21.3941L12 18.678L6.80547 21.3941C6.1386 21.7428 5.35909 21.1798 5.48645 20.4414L6.47825 14.6918L2.27575 10.6219C1.73617 10.0994 2.03322 9.18848 2.77852 9.08017L8.58737 8.23597Z"/>',
	chevron: '<path d="M9 6L15 12L9 18"/>',
	sun: '<path d="M12 18C15.3137 18 18 15.3137 18 12C18 8.68629 15.3137 6 12 6C8.68629 6 6 8.68629 6 12C6 15.3137 8.68629 18 12 18Z"/><path d="M22 12L23 12"/><path d="M12 2V1"/><path d="M12 23V22"/><path d="M20 20L19 19"/><path d="M20 4L19 5"/><path d="M4 20L5 19"/><path d="M4 4L5 5"/><path d="M1 12L2 12"/>',
	moon: '<path d="M3 11.5066C3 16.7497 7.25034 21 12.4934 21C16.2209 21 19.4466 18.8518 21 15.7259C12.4934 15.7259 8.27411 11.5066 8.27411 3C5.14821 4.55344 3 7.77915 3 11.5066Z"/>',
	auto: '<path d="M12 7L13.5307 8.30448L15.5355 8.46447L15.6955 10.4693L17 12L15.6955 13.5307L15.5355 15.5355L13.5307 15.6955L12 17L10.4693 15.6955L8.46447 15.5355L8.30448 13.5307L7 12L8.30448 10.4693L8.46447 8.46447L10.4693 8.30448L12 7Z"/><path d="M10.4693 15.6955L12 17V7L10.4693 8.30448L8.46447 8.46447L8.30448 10.4693L7 12L8.30448 13.5307L8.46447 15.5355L10.4693 15.6955Z" fill="currentColor"/><path d="M21 3.6V20.4C21 20.7314 20.7314 21 20.4 21H3.6C3.26863 21 3 20.7314 3 20.4V3.6C3 3.26863 3.26863 3 3.6 3H20.4C20.7314 3 21 3.26863 21 3.6Z"/>',
	memory: '<path d="M7 19.4V4.6C7 4.26863 7.26863 4 7.6 4H16.4C16.7314 4 17 4.26863 17 4.6V19.4C17 19.7314 16.7314 20 16.4 20H7.6C7.26863 20 7 19.7314 7 19.4Z"/><path d="M14 20V22.5"/><path d="M10 20V22.5"/><path d="M14 4V1.5"/><path d="M10 4V1.5"/><path d="M7 12H4.5"/><path d="M19.5 12H17"/><path d="M7 6.5H4.5"/><path d="M19.5 6.5H17"/><path d="M7 17.5H4.5"/><path d="M19.5 17.5H17"/>',
	info: '<path d="M12 11.5V16.5"/><path d="M12 7.51L12.01 7.49889"/><path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"/>',
	warn: '<path d="M20.0429 21H3.95705C2.41902 21 1.45658 19.3364 2.22324 18.0031L10.2662 4.01533C11.0352 2.67792 12.9648 2.67791 13.7338 4.01532L21.7768 18.0031C22.5434 19.3364 21.581 21 20.0429 21Z"/><path d="M12 9V13"/><path d="M12 17.01L12.01 16.9989"/>',
	note: '<path d="M14.3632 5.65156L15.8431 4.17157C16.6242 3.39052 17.8905 3.39052 18.6716 4.17157L20.0858 5.58579C20.8668 6.36683 20.8668 7.63316 20.0858 8.41421L18.6058 9.8942M14.3632 5.65156L4.74749 15.2672C4.41542 15.5993 4.21079 16.0376 4.16947 16.5054L3.92738 19.2459C3.87261 19.8659 4.39148 20.3848 5.0115 20.33L7.75191 20.0879C8.21972 20.0466 8.65806 19.8419 8.99013 19.5099L18.6058 9.8942M14.3632 5.65156L18.6058 9.8942"/>',
	close: '<path d="M6.75827 17.2426L12.0009 12M17.2435 6.75736L12.0009 12M12.0009 12L6.75827 6.75736M12.0009 12L17.2435 17.2426"/>',
	enter: '<path d="M19 12H12M12 12L15 15M12 12L15 9"/><path d="M19 6V5C19 3.89543 18.1046 3 17 3H7C5.89543 3 5 3.89543 5 5V19C5 20.1046 5.89543 21 7 21H17C18.1046 21 19 20.1046 19 19V18"/>',
	lang: '<path d="M2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12Z"/><path d="M13 2.04932C13 2.04932 16 5.99994 16 11.9999C16 17.9999 13 21.9506 13 21.9506"/><path d="M11 21.9506C11 21.9506 8 17.9999 8 11.9999C8 5.99994 11 2.04932 11 2.04932"/><path d="M2.62964 15.5H21.3704"/><path d="M2.62964 8.5H21.3704"/>',
	logout: '<path d="M12 12H19M19 12L16 15M19 12L16 9"/><path d="M19 6V5C19 3.89543 18.1046 3 17 3H7C5.89543 3 5 3.89543 5 5V19C5 20.1046 5.89543 21 7 21H17C18.1046 21 19 20.1046 19 19V18"/>',
	help: '<path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"/><path d="M9 9C9 5.49997 14.5 5.5 14.5 9C14.5 11.5 12 10.9999 12 13.9999"/><path d="M12 18.01L12.01 17.9989"/>',
	menu: '<path d="M3 5H21"/><path d="M3 12H21"/><path d="M3 19H21"/>',
	dot: '<circle cx="12" cy="12" r="2.5"/>'
};

const callSystemInfo = rpc.declare({ object: 'system', method: 'info' });
const callBoard = rpc.declare({ object: 'system', method: 'board' });
const callIfDump = rpc.declare({ object: 'network.interface', method: 'dump', expect: { 'interface': [] } });
const callLeases = rpc.declare({ object: 'luci-rpc', method: 'getDHCPLeases', expect: { '': {} } });
const callWireless = rpc.declare({ object: 'luci-rpc', method: 'getWirelessDevices', expect: { '': {} } });
const callIwInfo = rpc.declare({ object: 'iwinfo', method: 'info', params: [ 'device' ], expect: { '': {} } });
const callAssoc = rpc.declare({ object: 'iwinfo', method: 'assoclist', params: [ 'device' ], expect: { results: [] } });
const callInitList = rpc.declare({ object: 'luci', method: 'getInitList', expect: { '': {} } });
const callProcs = rpc.declare({ object: 'luci', method: 'getProcessList', expect: { result: [] } });
const callUpgrades = rpc.declare({ object: 'luci.corenet', method: 'upgrades', params: [ 'force' ], expect: { '': {} } });
const callUpgStart = rpc.declare({ object: 'luci.corenet', method: 'upgrade_start', params: [ 'packages' ], expect: { '': {} } });
const callUpgStatus = rpc.declare({ object: 'luci.corenet', method: 'upgrade_status', expect: { '': {} } });
const callMirrorList = rpc.declare({ object: 'luci.corenet', method: 'mirror_list', expect: { '': {} } });
const callMirrorSet = rpc.declare({ object: 'luci.corenet', method: 'mirror_set', params: [ 'id' ], expect: { '': {} } });

/* kernel modules must match the running kernel - they are upgraded by a firmware sysupgrade */
const UPG_SKIP = /^(kmod-|kernel$)/;

const PROXIES = [
	{ init: 'passwall2', name: 'PassWall 2', path: 'admin/services/passwall2', re: /passwall2\// },
	{ init: 'passwall', name: 'PassWall', path: 'admin/services/passwall', re: /\/passwall\// },
	{ init: 'openclash', name: 'OpenClash', path: 'admin/services/openclash', re: /clash|mihomo/ },
	{ init: 'homeproxy', name: 'HomeProxy', path: 'admin/services/homeproxy', re: /homeproxy|sing-box/ },
	{ init: 'nikki', name: 'Nikki', path: 'admin/services/nikki', re: /mihomo/ }
];

function $(sel) { return document.querySelector(sel); }

function store(key, val) {
	try {
		if (val === undefined) return localStorage.getItem(key);
		if (val === null) localStorage.removeItem(key);
		else localStorage.setItem(key, val);
	} catch (e) {}
	return null;
}

function svg(name, cls) {
	const s = document.createElement('span');
	s.className = 'cn-ico' + (cls ? ' ' + cls : '');
	s.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + (ICON[name] || ICON.dot) + '</svg>';
	return s;
}

/* LuCI status images (ports, devices, signal) -> Iconoir versions shipped with the theme */
const SWAP_RE = /\/resources\/icons\/((port_(?:pse_)?(?:up|down))|((?:ethernet|bridge|switch|vlan|wifi|tunnel|wireguard|alias|vrf)(?:_disabled)?)|(signal-(?:none|\d{3}-\d{3})))\.svg(\?.*)?$/;

function swapImg(img) {
	const src = img.getAttribute('src') || '';
	const m = src.indexOf('/resources/icons/') >= 0 && src.match(SWAP_RE);
	if (m) img.setAttribute('src', (L.env.media || '/luci-static/corenet') + '/icons/' + m[1] + '.svg');
}

function watchImages() {
	document.querySelectorAll('img[src*="/resources/icons/"]').forEach(swapImg);
	new MutationObserver((list) => {
		for (const mu of list) {
			if (mu.type == 'attributes') { swapImg(mu.target); continue; }
			mu.addedNodes.forEach((n) => {
				if (n.nodeType != 1) return;
				if (n.tagName == 'IMG') swapImg(n);
				else if (n.querySelector) n.querySelectorAll('img').forEach(swapImg);
			});
		}
	}).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: [ 'src' ] });
}

function txt(tag, cls, text) {
	const el = document.createElement(tag);
	if (cls) el.className = cls;
	if (text != null) el.textContent = String(text);
	return el;
}

function H() { return window.CN_HELP || { ui: {}, groups: {}, pages: {} }; }
function lang() { return document.documentElement.getAttribute('data-cn-lang') === 'fa' ? 'fa' : 'en'; }
function fa() { return lang() === 'fa'; }

function t(key) {
	const e = H().ui[key];
	return e ? (e[lang()] || e.en) : key;
}

function num(v) {
	const s = String(v);
	return fa() ? s.replace(/[0-9]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d]).replace(/\./g, '٫') : s;
}

function fmtBytes(b) {
	const u = [ 'B', 'KB', 'MB', 'GB', 'TB' ];
	let i = 0;
	b = +b || 0;
	while (b >= 1024 && i < u.length - 1) { b /= 1024; i++; }
	return '⁦' + num(b.toFixed(b >= 100 || i == 0 ? 0 : 1)) + ' ' + u[i] + '⁩';
}

function fmtUptime(s, short) {
	s = Math.max(0, Math.floor(+s || 0));
	const d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60);
	const p = [];
	if (d) p.push(num(d) + (fa() ? ' ' : '') + t('days'));
	if (d || h) p.push(num(h) + (fa() ? ' ' : '') + t('hours'));
	if (!short || !d) p.push(num(m) + (fa() ? ' ' : '') + t('minutes'));
	return p.join(fa() ? ' و ' : ' ');
}

return baseclass.extend({
	__init__() {
		this.items = [];
		this.byPath = {};
		this.cats = [];

		watchImages();

		/* Ensure dismissed LuCI notifications are always removed from the DOM,
		   including under prefers-reduced-motion where transitionend/animationend never fire. */
		const dismissMsg = (n) => {
			if (!n || n._cnDismissing || !n.parentNode) return;
			n._cnDismissing = true;
			const rm = () => { if (n.parentNode) n.parentNode.removeChild(n); };
			const cs = window.getComputedStyle(n);
			const dur = parseFloat(cs.transitionDuration) || parseFloat(cs.animationDuration) || 0;
			if (!dur || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
				rm();
				return;
			}
			n.addEventListener('transitionend', rm, { once: true });
			n.addEventListener('animationend', rm, { once: true });
			window.setTimeout(rm, Math.ceil(dur * 1000) + 80);
		};
		const watchTarget = $('#maincontent') || document.body;
		new MutationObserver((list) => {
			for (const mu of list) {
				const n = mu.target;
				if (n && n.nodeType == 1 && n.classList.contains('alert-message') && n.classList.contains('fade-out'))
					dismissMsg(n);
			}
		}).observe(watchTarget, { attributes: true, attributeFilter: [ 'class' ], subtree: true });

		ui.menu.load().then((tree) => this.render(tree));
	},

	/* ------------------------------------------------------------ menu tree */

	render(tree) {
		this.tree = tree;
		this.renderModeMenu(tree);

		const mode = this.modeRoot;
		if (mode) {
			this.buildIndex(mode.node, mode.name);
			this.renderNav();
			this.renderCrumbs();
			this.renderHelp();

			if (L.env.dispatchpath.length >= 3) {
				let node = tree, url = '';
				for (let i = 0; i < 3 && node; i++) {
					node = node.children[L.env.dispatchpath[i]];
					url = url + (url ? '/' : '') + L.env.dispatchpath[i];
				}
				if (node)
					this.renderTabMenu(node, url);
			}
		}

		this.bindChrome();
		this.refreshChrome();

		if (L.env.dispatchpath.join('/') == 'admin/status/overview')
			this.startDash();

		if (/^admin\/system\/(package-manager|opkg)$/.test(L.env.dispatchpath.join('/')))
			this.initUpgradeAll();
	},

	renderModeMenu(tree) {
		const ul = $('#modemenu');
		const children = ui.menu.getChildren(tree);

		children.forEach((child, index) => {
			const isActive = L.env.requestpath.length ? child.name === L.env.requestpath[0] : index === 0;

			if (ul)
				ul.appendChild(E('li', { 'class': isActive ? 'active' : '' }, [
					E('a', { 'href': L.url(child.name) }, [ _(child.title) ])
				]));

			if (isActive)
				this.modeRoot = { node: child, name: child.name };
		});

		if (ul && ul.children.length > 1)
			ul.style.display = '';
	},

	buildIndex(root, base) {
		const walk = (node, path, depth, cat) => {
			ui.menu.getChildren(node).forEach((child) => {
				const p = path + '/' + child.name;
				const it = { path: p, node: child, depth: depth, cat: depth == 1 ? p : cat, parent: path };
				this.items.push(it);
				this.byPath[p] = it;
				if (depth == 1)
					this.cats.push(it);
				/* getChildren() resolves alias nodes to their target, which has
				   no children - descend into the raw tree node instead */
				if (depth < 3)
					walk((node.children || {})[child.name] || child, p, depth + 1, it.cat);
			});
		};
		walk(root, base, 1, null);
	},

	help(path) { return H().pages[path] || null; },

	titleOf(it) {
		const h = it.depth == 1 ? H().groups[it.path] : this.help(it.path);
		if (fa() && h && h.fa)
			return h.fa;
		return _(it.node.title);
	},

	iconOf(it) {
		const h = it.depth == 1 ? H().groups[it.path] : this.help(it.path);
		if (h && h.i)
			return h.i;
		return it.depth == 1 ? 'services' : 'dot';
	},

	isActive(path) {
		const cur = L.env.dispatchpath.join('/');
		return cur == path || cur.indexOf(path + '/') == 0;
	},

	getPins() {
		let pins = null;
		try { pins = JSON.parse(store('cn-pins') || 'null'); } catch (e) {}
		if (!Array.isArray(pins))
			pins = Array.isArray(window.CN_PINS) ? window.CN_PINS : [
				'admin/status/overview', 'admin/network/wireless', 'admin/system/package-manager', 'admin/services/passwall2'
			];
		return pins.filter((p) => this.byPath[p]);
	},

	togglePin(path) {
		const pins = this.getPins();
		const i = pins.indexOf(path);
		if (i >= 0) pins.splice(i, 1);
		else pins.push(path);
		store('cn-pins', JSON.stringify(pins));
		this.renderNav();
	},

	renderNav() {
		const nav = $('#cn-nav');
		if (!nav) return;
		nav.innerHTML = '';

		const pins = this.getPins();

		/* accordion: exactly one group is open - favorites take part too.
		   Default is the category of the current page; favorites open instead
		   only when the user came in through them (remembered per tab). */
		if (this.openGrp === undefined) {
			let last = null;
			try { last = sessionStorage.getItem('cn-open'); } catch (e) {}
			const cur = this.cats.find((c) => this.isActive(c.path));
			this.openGrp = (last == 'fav' && pins.some((p) => this.isActive(p))) ? 'fav' : (cur ? cur.path : '');
			store('cn-fav-open', null);
		}

		if (pins.length)
			nav.appendChild(this.navGroup('fav', t('favorites'), 'star', pins.map((p) => this.byPath[p]), true));

		this.cats.forEach((cat) => {
			if (/\/logout$/.test(cat.path))
				return;
			const kids = this.items.filter((it) => it.depth == 2 && it.cat == cat.path);
			if (!kids.length) {
				nav.appendChild(this.navGroup(cat.path, this.titleOf(cat), this.iconOf(cat), [ cat ], false));
				return;
			}
			nav.appendChild(this.navGroup(cat.path, this.titleOf(cat), this.iconOf(cat), kids, false));
		});
	},

	navGroup(id, title, ico, items, isFav) {
		const active = !isFav && this.isActive(id);
		const isOpen = this.openGrp == id;
		const remember = () => { try { sessionStorage.setItem('cn-open', id); } catch (e) {} };
		const sec = E('div', { 'class': 'cn-grp' + (isOpen ? ' open' : '') + (active ? ' active' : '') + (isFav ? ' fav' : '') });
		const head = E('button', { 'type': 'button', 'class': 'cn-grp-h' });
		head.appendChild(svg(ico));
		head.appendChild(txt('span', 'cn-grp-t', title));
		head.appendChild(svg('chevron', 'cn-chev'));
		head.addEventListener('click', () => {
			const opening = !sec.classList.contains('open');
			if (opening) {
				document.querySelectorAll('#cn-nav .cn-grp.open').forEach((g) => { if (g !== sec) g.classList.remove('open'); });
				remember();
			}
			this.openGrp = opening ? id : '';
			sec.classList.toggle('open', opening);
		});

		const ul = E('ul', { 'class': 'cn-grp-l' });
		const pins = this.getPins();

		items.forEach((it) => {
			const pinned = pins.indexOf(it.path) >= 0;
			const a = E('a', { 'href': L.url(it.path) });
			a.addEventListener('click', remember);
			a.appendChild(svg(this.iconOf(it)));
			a.appendChild(txt('span', 'cn-lnk-t', this.titleOf(it)));
			if (isFav && it.depth > 2 && this.byPath[it.parent])
				a.appendChild(txt('small', 'cn-lnk-p', this.titleOf(this.byPath[it.parent])));

			const pin = E('button', {
				'type': 'button',
				'class': 'cn-pin' + (pinned ? ' on' : ''),
				'title': pinned ? t('unpin') : t('pin')
			});
			pin.appendChild(svg('star'));
			pin.addEventListener('click', (ev) => {
				ev.preventDefault();
				ev.stopPropagation();
				this.togglePin(it.path);
			});

			ul.appendChild(E('li', { 'class': this.isActive(it.path) ? 'active' : '' }, [ a, pin ]));
		});

		sec.appendChild(head);
		sec.appendChild(ul);
		return sec;
	},

	renderTabMenu(tree, url, level) {
		const container = $('#tabmenu');
		const ul = E('ul', { 'class': 'tabs' });
		const children = ui.menu.getChildren(tree);
		let activeNode = null;

		children.forEach((child) => {
			const isActive = (L.env.dispatchpath[3 + (level || 0)] == child.name);
			const path = url + '/' + child.name;
			const h = this.help(path);
			const title = (fa() && h && h.fa) ? h.fa : _(child.title);
			const a = E('a', { 'href': L.url(url, child.name) });
			a.textContent = title;
			ul.appendChild(E('li', { 'class': 'tabmenu-item-%s %s'.format(child.name, isActive ? 'active' : '') }, [ a ]));
			if (isActive)
				activeNode = child;
		});

		if (ul.children.length == 0)
			return E([]);

		if (!level)
			container.innerHTML = '';
		container.appendChild(ul);
		container.style.display = '';

		if (activeNode)
			this.renderTabMenu(activeNode, url + '/' + activeNode.name, (level || 0) + 1);

		return ul;
	},

	renderCrumbs() {
		const box = $('#cn-crumbs');
		if (!box) return;
		box.innerHTML = '';

		const dp = L.env.dispatchpath;
		let first = true;
		for (let i = 2; i <= dp.length; i++) {
			const it = this.byPath[dp.slice(0, i).join('/')];
			if (!it) continue;
			if (!first) box.appendChild(svg('chevron', 'cn-crumb-sep'));
			const last = (i == dp.length) || !this.byPath[dp.slice(0, i + 1).join('/')];
			const a = E(last ? 'span' : 'a', last ? { 'class': 'cn-crumb cur' } : { 'class': 'cn-crumb', 'href': L.url(it.path) });
			a.textContent = this.titleOf(it);
			box.appendChild(a);
			first = false;
			if (last) break;
		}
	},

	/* ------------------------------------------------------------ page help */

	renderHelp() {
		const box = $('#cn-help');
		if (!box) return;
		box.innerHTML = '';
		box.className = '';

		const dp = L.env.dispatchpath;
		const cands = [];
		for (let i = dp.length; i >= 2; i--)
			cands.push(dp.slice(0, i).join('/'));

		let page = null, pagePath = null;
		const warns = [], notes = [];
		const L2 = lang();
		const custom = window.CN_NOTES || {};

		cands.forEach((p) => {
			const h = this.help(p);
			if (h && !page && (h.en || h.fd)) { page = h; pagePath = p; }
			if (h && (h.w || h.fw)) {
				const w = (L2 == 'fa' ? h.fw : h.w) || h.w || h.fw;
				if (warns.indexOf(w) < 0) warns.push(w);
			}
			const n = custom[p];
			if (n) [].concat(n).forEach((x) => {
				const s = typeof x == 'string' ? x : (x[L2] || x.en || x.fa);
				if (s && notes.indexOf(s) < 0) notes.push(s);
			});
		});

		this.hasHelp = !!(page || warns.length || notes.length);
		const btn = $('#cn-help-btn');
		if (btn) btn.style.display = this.hasHelp ? '' : 'none';

		if (!this.hasHelp || store('cn-help') == 'off')
			return;

		box.className = 'cn-help';
		const it = this.byPath[pagePath];
		const head = E('div', { 'class': 'cn-help-h' });
		head.appendChild(svg(it ? this.iconOf(it) : 'info', 'cn-help-ico'));
		const tt = E('div', { 'class': 'cn-help-tt' });
		tt.appendChild(txt('small', null, t('help')));
		tt.appendChild(txt('b', null, it ? this.titleOf(it) : (page && (fa() ? page.fa : '')) || ''));
		head.appendChild(tt);
		const close = E('button', { 'type': 'button', 'class': 'cn-icon-btn cn-help-x', 'title': t('hide') });
		close.appendChild(svg('close'));
		close.addEventListener('click', () => { store('cn-help', 'off'); this.renderHelp(); });
		head.appendChild(close);
		box.appendChild(head);

		if (page)
			box.appendChild(txt('p', 'cn-help-d', (L2 == 'fa' ? page.fd : page.en) || page.en || page.fd));

		warns.forEach((w) => {
			const d = E('div', { 'class': 'cn-help-w' });
			d.appendChild(svg('warn'));
			d.appendChild(txt('span', null, w));
			box.appendChild(d);
		});
		notes.forEach((n) => {
			const d = E('div', { 'class': 'cn-help-n' });
			d.appendChild(svg('note'));
			d.appendChild(txt('span', null, n));
			box.appendChild(d);
		});
	},

	/* ------------------------------------------------------------ chrome */

	bindChrome() {
		if (this.bound) return;
		this.bound = true;

		const body = document.body;
		const closeNav = () => body.classList.remove('cn-nav-open');

		const burger = $('#cn-burger');
		if (burger) burger.addEventListener('click', () => body.classList.toggle('cn-nav-open'));
		const scrim = $('#cn-scrim');
		if (scrim) scrim.addEventListener('click', closeNav);

		[ '#cn-search-btn', '#cn-search-btn2' ].forEach((s) => {
			const b = $(s);
			if (b) b.addEventListener('click', () => { closeNav(); this.openPalette(); });
		});

		const lb = $('#cn-lang-btn');
		if (lb) lb.addEventListener('click', () => {
			const l = fa() ? 'en' : 'fa';
			document.documentElement.setAttribute('data-cn-lang', l);
			store('cn-lang', l);
			this.relabel();
		});

		const tb = $('#cn-theme-btn');
		if (tb) tb.addEventListener('click', () => {
			const order = [ 'dark', 'light', 'auto' ];
			const cur = document.documentElement.getAttribute('data-cn-theme') || 'dark';
			const next = order[(order.indexOf(cur) + 1) % order.length];
			document.documentElement.setAttribute('data-cn-theme', next);
			store('cn-theme', next);
			if (window.cnApplyTheme) window.cnApplyTheme();
			this.refreshChrome();
		});

		const hb = $('#cn-help-btn');
		if (hb) hb.addEventListener('click', () => {
			store('cn-help', store('cn-help') == 'off' ? null : 'off');
			this.renderHelp();
		});

		document.addEventListener('keydown', (ev) => {
			const tag = (ev.target && ev.target.tagName) || '';
			const typing = /INPUT|TEXTAREA|SELECT/.test(tag) || (ev.target && ev.target.isContentEditable);
			if ((ev.ctrlKey || ev.metaKey) && (ev.key == 'k' || ev.key == 'K')) {
				ev.preventDefault();
				this.openPalette();
			}
			else if (ev.key == 'Escape' && document.body.classList.contains('cn-nav-open')) {
				closeNav();
			}
			else if (ev.key == '/' && !typing && !document.body.classList.contains('modal-overlay-active')) {
				ev.preventDefault();
				this.openPalette();
			}
		});

		const pal = $('#cn-palette');
		if (pal) {
			pal.addEventListener('click', (ev) => { if (ev.target === pal) this.closePalette(); });
			const q = $('#cn-pal-q');
			q.addEventListener('input', () => this.searchPalette(q.value));
			q.addEventListener('keydown', (ev) => this.palKey(ev));
		}
	},

	relabel() {
		this.refreshChrome();
		this.renderNav();
		this.renderCrumbs();
		this.renderHelp();
		if (L.env.dispatchpath.length >= 3) {
			let node = this.tree, url = '';
			for (let i = 0; i < 3 && node; i++) {
				node = node.children[L.env.dispatchpath[i]];
				url = url + (url ? '/' : '') + L.env.dispatchpath[i];
			}
			if (node) this.renderTabMenu(node, url);
		}
		if (this.dashData) this.drawDash();
	},

	refreshChrome() {
		const l = lang();
		document.querySelectorAll('.cn-i18n').forEach((el) => {
			const v = el.getAttribute('data-' + l);
			if (v != null) el.textContent = v;
		});

		const ll = $('#cn-lang-lbl');
		if (ll) ll.textContent = fa() ? 'فارسی' : 'English';

		const th = document.documentElement.getAttribute('data-cn-theme') || 'dark';
		const tl = $('#cn-theme-lbl');
		if (tl) tl.textContent = t(th);
		const tb = $('#cn-theme-btn');
		if (tb) {
			const old = tb.querySelector('svg');
			const ico = svg(th == 'light' ? 'sun' : (th == 'auto' ? 'auto' : 'moon'));
			if (old) old.replaceWith(ico.firstChild);
		}

		const q = $('#cn-pal-q');
		if (q) q.placeholder = t('search');
	},

	/* ------------------------------------------------------------ palette */

	openPalette() {
		const pal = $('#cn-palette');
		if (!pal) return;
		pal.hidden = false;
		document.body.classList.add('cn-pal-open');
		const q = $('#cn-pal-q');
		q.value = '';
		q.placeholder = t('search');
		this.searchPalette('');
		setTimeout(() => q.focus(), 10);
	},

	closePalette() {
		const pal = $('#cn-palette');
		if (pal) pal.hidden = true;
		document.body.classList.remove('cn-pal-open');
	},

	searchPalette(query) {
		const list = $('#cn-pal-list');
		list.innerHTML = '';
		const norm = (x) => String(x || '').toLowerCase().replace(/[-_‌]/g, '').replace(/ي/g, 'ی').replace(/ك/g, 'ک');
		const toks = norm(query).trim().split(/\s+/).filter(Boolean);

		const res = [];
		this.items.forEach((it) => {
			if (it.depth == 1 && this.items.some((x) => x.cat == it.path && x.depth == 2))
				return;
			if (/\/logout$/.test(it.path))
				return;
			const h = this.help(it.path) || {};
			const parent = this.byPath[it.parent];
			const ph = parent ? (this.help(parent.path) || H().groups[parent.path] || {}) : {};
			const fields = [
				[ norm(_(it.node.title)) + ' ' + norm(h.fa), 10 ],
				[ (parent ? norm(_(parent.node.title)) + ' ' + norm(ph.fa) : '') + ' ' + norm((H().groups[it.cat] || {}).fa), 3 ],
				[ norm(it.path.replace(/\//g, ' ')), 2 ],
				[ norm(h.k), 6 ],
				[ norm(h.en) + ' ' + norm(h.fd), 1 ]
			];

			let score = 0;
			for (const tk of toks) {
				let best = 0;
				for (const [ hay, w ] of fields) {
					const i = hay.indexOf(tk);
					if (i < 0) continue;
					const sc = (i == 0 || hay[i - 1] == ' ') ? w * 1.5 : w;
					if (sc > best) best = sc;
				}
				if (!best) return;
				score += best;
			}
			res.push({ it, score });
		});

		res.sort((a, b) => b.score - a.score || a.it.depth - b.it.depth);
		const shown = toks.length ? res.slice(0, 30) : res.filter((r) => r.it.depth == 2).slice(0, 40);

		if (!shown.length) {
			list.appendChild(txt('li', 'cn-pal-empty', t('noresult')));
			this.palSel = -1;
			return;
		}

		shown.forEach((r, i) => {
			const it = r.it;
			const li = E('li', { 'class': i == 0 ? 'sel' : '' });
			const a = E('a', { 'href': L.url(it.path) });
			a.appendChild(svg(this.iconOf(it)));
			const tw = E('span', { 'class': 'cn-pal-t' });
			tw.appendChild(txt('b', null, this.titleOf(it)));
			const trail = [];
			const cat = this.byPath[it.cat];
			if (cat && cat !== it) trail.push(this.titleOf(cat));
			if (it.depth > 2 && this.byPath[it.parent]) trail.push(this.titleOf(this.byPath[it.parent]));
			const other = fa() ? _(it.node.title) : ((this.help(it.path) || {}).fa || '');
			if (other && other != this.titleOf(it)) trail.push(other);
			tw.appendChild(txt('small', null, trail.join(' · ')));
			a.appendChild(tw);
			a.appendChild(svg('enter', 'cn-pal-enter'));
			li.appendChild(a);
			li.addEventListener('mousemove', () => this.palMark(i));
			list.appendChild(li);
		});
		this.palSel = 0;
	},

	palMark(i) {
		const lis = document.querySelectorAll('#cn-pal-list li:not(.cn-pal-empty)');
		if (!lis.length) return;
		this.palSel = (i + lis.length) % lis.length;
		lis.forEach((li, j) => li.classList.toggle('sel', j == this.palSel));
		lis[this.palSel].scrollIntoView({ block: 'nearest' });
	},

	palKey(ev) {
		if (ev.key == 'Escape') { this.closePalette(); return; }
		if (ev.key == 'ArrowDown') { ev.preventDefault(); this.palMark(this.palSel + 1); }
		else if (ev.key == 'ArrowUp') { ev.preventDefault(); this.palMark(this.palSel - 1); }
		else if (ev.key == 'Enter') {
			ev.preventDefault();
			const a = document.querySelector('#cn-pal-list li.sel a');
			if (a) location.href = a.href;
		}
	},

	/* ------------------------------------------------------------ dashboard */

	startDash() {
		const box = $('#cn-dash');
		if (!box) return;
		box.className = 'cn-dash';
		this.dashData = {};

		const fast = () => {
			if (document.hidden) return Promise.resolve();
			return Promise.all([
				L.resolveDefault(callSystemInfo(), null),
				L.resolveDefault(callIfDump(), []),
				L.resolveDefault(callLeases(), {}),
				L.resolveDefault(callWireless(), {})
			]).then((r) => {
				const [ sys, ifs, leases, wl ] = r;
				const devs = [];
				Object.keys(wl || {}).forEach((radio) => {
					((wl[radio] || {}).interfaces || []).forEach((i) => { if (i.ifname) devs.push(i.ifname); });
				});
				return Promise.all(devs.map((d) => Promise.all([
					L.resolveDefault(callIwInfo(d), {}),
					L.resolveDefault(callAssoc(d), [])
				]))).then((iw) => {
					const iwmap = {};
					devs.forEach((d, i) => { iwmap[d] = { info: iw[i][0] || {}, assoc: iw[i][1] || [] }; });
					Object.assign(this.dashData, { sys, ifs, leases, wl, iwmap });
					this.drawDash();
				});
			});
		};

		const slow = () => {
			if (document.hidden) return Promise.resolve();
			return Promise.all([
				L.resolveDefault(callInitList(), {}),
				L.resolveDefault(callProcs(), [])
			]).then(([ init, procs ]) => {
				Object.assign(this.dashData, { init, procs });
				this.drawDash();
			});
		};

		const upd = () => L.resolveDefault(callUpgrades(false), null).then((u) => {
			this.dashData.upg = u;
			this.drawDash();
		});

		L.resolveDefault(callBoard(), {}).then((b) => { this.dashData.board = b; });
		fast();
		slow();
		upd();
		window.setInterval(fast, 5000);
		window.setInterval(slow, 15000);
		window.setInterval(upd, 1800000);
	},

	card(cls, ico, title, href) {
		const c = E(href ? 'a' : 'div', href ? { 'class': 'cn-card ' + cls, 'href': href } : { 'class': 'cn-card ' + cls });
		const h = E('div', { 'class': 'cn-card-h' });
		h.appendChild(svg(ico));
		h.appendChild(txt('span', null, title));
		c.appendChild(h);
		return c;
	},

	bar(pct, warn) {
		const b = E('div', { 'class': 'cn-bar' + (warn ? ' warn' : '') });
		const f = E('i');
		f.style.width = Math.max(0, Math.min(100, pct)).toFixed(1) + '%';
		b.appendChild(f);
		return b;
	},

	drawDash() {
		const box = $('#cn-dash');
		const d = this.dashData || {};
		if (!box || !d.sys) return;
		box.innerHTML = '';
		const grid = E('div', { 'class': 'cn-grid' });

		/* Internet */
		const wan = (d.ifs || []).find((i) => i.up && (i.route || []).some((r) => r.target == '0.0.0.0' && r.mask == 0));
		const ci = this.card('cn-c-net', 'globe', t('internet'), L.url('admin/network/network'));
		const st = E('div', { 'class': 'cn-state ' + (wan ? 'ok' : 'bad') });
		st.appendChild(E('i'));
		st.appendChild(txt('span', null, wan ? t('connected') : t('disconnected')));
		ci.appendChild(st);
		if (wan) {
			const ip = ((wan['ipv4-address'] || [])[0] || {}).address;
			ci.appendChild(txt('div', 'cn-big cn-ltr', ip || '—'));
			ci.appendChild(txt('div', 'cn-sub', '\u2066' + (wan.interface || '') + ' · ' + (wan.proto || '').toUpperCase() + '\u2069 · ' + fmtUptime(wan.uptime)));
		}
		grid.appendChild(ci);

		/* System */
		const sys = d.sys;
		const cs = this.card('cn-c-sys', 'system', t('system'), L.url('admin/status/realtime'));
		cs.appendChild(txt('div', 'cn-big', fmtUptime(sys.uptime, true)));
		cs.appendChild(txt('div', 'cn-sub', t('uptime')));
		const ld = (sys.load || []).map((x) => num((x / 65536).toFixed(2))).join(fa() ? ' ، ' : ' · ');
		cs.appendChild(txt('div', 'cn-kv', t('load') + ': ' + ld));
		if (d.board && d.board.release)
			cs.appendChild(txt('div', 'cn-kv cn-ltr', (d.board.release.description || '').replace(/\s*\([^)]*\)/, '')));
		grid.appendChild(cs);

		/* Memory */
		const mem = sys.memory || {};
		const mu = (mem.total || 0) - (mem.available || mem.free || 0);
		const mp = mem.total ? mu / mem.total * 100 : 0;
		const cm = this.card('cn-c-mem', 'memory', t('memory'), L.url('admin/status/processes'));
		cm.appendChild(txt('div', 'cn-big', num(Math.round(mp)) + (fa() ? '٪' : '%')));
		cm.appendChild(this.bar(mp, mp >= 90));
		cm.appendChild(txt('div', 'cn-sub', fmtBytes(mu) + ' / ' + fmtBytes(mem.total)));
		grid.appendChild(cm);

		/* Storage */
		const root = sys.root || {};
		const rp = root.total ? root.used / root.total * 100 : 0;
		const warnS = rp >= 80;
		const cd = this.card('cn-c-disk' + (warnS ? ' warn' : ''), 'disk', t('storage'), L.url('admin/system/package-manager'));
		cd.appendChild(txt('div', 'cn-big', num(Math.round(rp)) + (fa() ? '٪' : '%')));
		cd.appendChild(this.bar(rp, warnS));
		cd.appendChild(txt('div', 'cn-sub', fmtBytes((root.avail || 0) * 1024) + ' ' + t('free') + ' / ' + fmtBytes((root.total || 0) * 1024)));
		if (warnS) cd.appendChild(txt('div', 'cn-warn', t('storage_warn')));
		grid.appendChild(cd);

		/* Clients */
		const leases = ((d.leases || {}).dhcp_leases || []).length;
		let sta = 0;
		Object.keys(d.iwmap || {}).forEach((k) => { sta += (d.iwmap[k].assoc || []).length; });
		const cc = this.card('cn-c-cli', 'users', t('clients'), L.url('admin/network/dhcp'));
		cc.appendChild(txt('div', 'cn-big', num(leases)));
		cc.appendChild(txt('div', 'cn-sub', t('leases')));
		cc.appendChild(txt('div', 'cn-kv', t('wifi_clients') + ': ' + num(sta)));
		grid.appendChild(cc);

		/* Proxy */
		const init = d.init || {};
		const procs = d.procs || [];
		PROXIES.filter((p) => init[p.init]).forEach((p) => {
			const proc = procs.find((x) => p.re.test(x.COMMAND || ''));
			const core = proc ? ((proc.COMMAND || '').split(' ')[0].split('/').pop()) : '';
			const enabled = !!init[p.init].enabled;
			const state = proc ? 'ok' : (enabled ? 'bad' : 'off');
			const cp = this.card('cn-c-proxy', 'rocket', p.name, L.url(p.path));
			const s = E('div', { 'class': 'cn-state ' + state });
			s.appendChild(E('i'));
			s.appendChild(txt('span', null, proc ? t('running') : (enabled ? t('stopped') : t('disabled'))));
			cp.appendChild(s);
			cp.appendChild(txt('div', 'cn-big cn-ltr', core || '—'));
			cp.appendChild(txt('div', 'cn-sub', t('proxy')));
			grid.appendChild(cp);
		});

		/* Updates */
		if (d.upg && d.upg.count != null) {
			const n = +d.upg.count || 0;
			const cu = this.card('cn-c-upd' + (n ? ' hot' : ''), 'upgrade', t('updates'), L.url('admin/system/package-manager'));
			cu.appendChild(txt('div', 'cn-big', num(n)));
			cu.appendChild(txt('div', 'cn-sub', n ? t('n_updates').replace('%d', num(n)) : t('up_to_date')));
			if (n) cu.appendChild(txt('div', 'cn-kv cn-ltr', (d.upg.packages || []).slice(0, 4).map((x) => x.name).join(', ') + (n > 4 ? ' …' : '')));
			grid.appendChild(cu);
		}

		box.appendChild(grid);

		/* Wi-Fi radios */
		const wl = d.wl || {};
		const radios = Object.keys(wl).sort();
		if (radios.length) {
			const w = this.card('cn-c-wifi', 'wifi', t('wireless'), L.url('admin/network/wireless'));
			const list = E('div', { 'class': 'cn-wl' });
			radios.forEach((r) => {
				const rd = wl[r] || {};
				const band = { '2g': '2.4 GHz', '5g': '5 GHz', '6g': '6 GHz', '60g': '60 GHz' }[(rd.config || {}).band] || '';
				(rd.interfaces || []).forEach((i) => {
					const info = Object.assign({}, i.iwinfo || {}, (d.iwmap[i.ifname] || {}).info || {});
					const n = ((d.iwmap[i.ifname] || {}).assoc || []).length;
					const row = E('div', { 'class': 'cn-wl-r' + (rd.up && i.ifname ? '' : ' off') });
					row.appendChild(E('i'));
					row.appendChild(txt('b', 'cn-ltr', (i.config || {}).ssid || i.section || r));
					row.appendChild(txt('span', 'cn-ltr', band || r));
					row.appendChild(txt('span', null, rd.up && i.ifname
						? t('channel') + ' ' + num(info.channel || (rd.config || {}).channel || '?') + (info.txpower != null ? ' · ' + num(info.txpower) + ' dBm' : '')
						: t('off')));
					row.appendChild(txt('span', 'cn-wl-n', num(n) + ' ' + t('clients')));
					list.appendChild(row);
				});
			});
			w.appendChild(list);
			box.appendChild(w);
		}
	},

	/* ------------------------------------------------------------ upgrade all */

	initUpgradeAll() {
		let tries = 0;
		const find = () => {
			const anchor = document.querySelector('#view button[data-command="update"]');
			if (!anchor) {
				if (++tries < 60) window.setTimeout(find, 300);
				return;
			}
			if (document.querySelector('.cn-upg-btn'))
				return;
			const btn = E('button', { 'class': 'btn cbi-button-action important cn-upg-btn', 'type': 'button' });
			btn.appendChild(svg('upgrade'));
			const lbl = txt('span', null, t('upgrade_all'));
			btn.appendChild(lbl);
			btn.addEventListener('click', () => this.upgradeAllDialog());
			anchor.parentNode.insertBefore(btn, anchor.nextSibling);
			anchor.parentNode.insertBefore(document.createTextNode(' '), btn);
			this.upgBtn = btn;
			this.upgLbl = lbl;

			const mb = E('button', { 'class': 'btn cn-upg-btn cn-mirror-btn', 'type': 'button', 'title': t('mirror') });
			mb.appendChild(svg('server'));
			mb.appendChild(txt('span', null, t('mirror')));
			mb.addEventListener('click', () => this.mirrorDialog(false));
			btn.parentNode.insertBefore(mb, btn.nextSibling);
			btn.parentNode.insertBefore(document.createTextNode(' '), mb);
			this.updAnchor = anchor;
			this.watchUpdateErrors();
			this.refreshUpgCount(false);

			/* "Update lists..." refreshes the indexes - recount when its dialog closes */
			anchor.addEventListener('click', () => {
				let n = 0;
				const iv = window.setInterval(() => {
					if (++n > 40 || !document.body.classList.contains('modal-overlay-active')) {
						window.clearInterval(iv);
						this.refreshUpgCount(true);
					}
				}, 1500);
			});

			L.resolveDefault(callUpgStatus(), {}).then((st) => {
				if (st && st.running) this.upgradeProgress();
			});
		};
		find();
	},

	/* "Update lists..." failed (server did not answer, request cut off): offer a mirror once per page */
	watchUpdateErrors() {
		const mc = document.querySelector('#maincontent') || document.body;
		const bad = /\b(apk|opkg) update\b/i;
		const check = (n) => {
			if (this.mirrorAsked || !n.classList || !n.classList.contains('alert-message'))
				return;
			if (bad.test(n.textContent || '')) {
				this.mirrorAsked = true;
				window.setTimeout(() => this.mirrorDialog(true), 300);
			}
		};
		new MutationObserver((list) => list.forEach((mu) => mu.addedNodes.forEach((n) => { if (n.nodeType == 1) check(n); })))
			.observe(mc, { childList: true });
	},

	mirrorDialog(auto) {
		const head = [];
		if (auto) head.push(txt('div', 'cn-upg-warn', t('mirror_auto')));
		head.push(txt('p', null, t('mirror_intro')));
		ui.showModal(t('mirror'), [ this.rtlBox(head.concat([ E('p', { 'class': 'spinning' }, [ t('mirror_testing') ]) ])) ]);

		L.resolveDefault(callMirrorList(), { error: 'rpc' }).then((res) => {
			if (!res || res.error || !Array.isArray(res.mirrors)) {
				ui.showModal(t('mirror'), [
					this.rtlBox(head.concat([ txt('div', 'cn-upg-warn', res && res.error == 'nofeeds' ? t('mirror_nofeeds') : t('mirror_fail').replace('%s', (res && res.error) || '?')) ])),
					E('div', { 'class': 'right' }, [ E('button', { 'class': 'btn', 'click': ui.hideModal }, [ t('close') ]) ])
				]);
				return;
			}

			const cur = res.mirrors.find((m) => m.current);
			const okList = res.mirrors.filter((m) => m.ok).sort((a, b) => (a.ms || 1e9) - (b.ms || 1e9));
			let pick = (cur && cur.ok) ? cur.id : (okList[0] || cur || res.mirrors[0]).id;

			const list = E('div', { 'class': 'cn-mir-list' });
			res.mirrors.forEach((m) => {
				const row = E('label', { 'class': 'cn-mir' + (m.ok ? ' ok' : ' bad') });
				const rb = E('input', { 'type': 'radio', 'name': 'cn-mir', 'value': m.id });
				rb.checked = m.id == pick;
				rb.addEventListener('change', () => { pick = m.id; });
				row.appendChild(rb);
				const tw = E('span', { 'class': 'cn-mir-t' });
				tw.appendChild(txt('b', 'cn-ltr', m.name));
				tw.appendChild(txt('small', 'cn-ltr', m.url.replace(/^https?:\/\//, '')));
				row.appendChild(tw);
				if (m.current) row.appendChild(txt('span', 'cn-mir-cur', t('mirror_current')));
				row.appendChild(txt('span', 'cn-mir-s', m.ok ? (m.ms != null ? t('mirror_ok').replace('%d', num(m.ms)) : '✓') : t('mirror_noanswer')));
				list.appendChild(row);
			});

			const foot = [];
			if (res.backup) foot.push(txt('p', 'cn-upg-note', t('mirror_backup').replace('%s', '\u2066' + res.file + '.corenet-orig\u2069')));

			ui.showModal(t('mirror'), [
				this.rtlBox(head.concat([ list ], foot)),
				E('div', { 'class': 'right' }, [
					E('button', { 'class': 'btn', 'click': ui.hideModal }, [ t('cancel') ]),
					' ',
					E('button', {
						'class': 'btn cbi-button-action important',
						'click': () => {
							L.resolveDefault(callMirrorSet(pick), { error: 'rpc' }).then((r) => {
								if (!r || !r.ok) {
									ui.hideModal();
									ui.addNotification(null, E('p', {}, [ t('mirror_fail').replace('%s', (r && r.error) || '?') ]), 'error');
									return;
								}
								const m = res.mirrors.find((x) => x.id == pick) || {};
								ui.showModal(t('mirror'), [
									this.rtlBox([ txt('div', 'cn-upg-info', t('mirror_done').replace('%s', m.name || r.base) + (pick != 'official' ? ' ' + t('mirror_kept') : '')) ]),
									E('div', { 'class': 'right' }, [
										E('button', { 'class': 'btn', 'click': ui.hideModal }, [ t('close') ]),
										' ',
										E('button', { 'class': 'btn cbi-button-action important', 'click': () => {
											ui.hideModal();
											this.mirrorAsked = false;
											if (this.updAnchor) window.setTimeout(() => this.updAnchor.click(), 200);
										} }, [ t('update_now') ])
									])
								]);
							});
						}
					}, [ t('mirror_use') ])
				])
			]);
		});
	},

	refreshUpgCount(force) {
		return L.resolveDefault(callUpgrades(force), null).then((u) => {
			const pk = ((u && u.packages) || []).filter((p) => !UPG_SKIP.test(p.name));
			if (this.upgLbl)
				this.upgLbl.textContent = t('upgrade_all') + (pk.length ? ' (' + num(pk.length) + ')' : '');
			if (this.upgBtn)
				this.upgBtn.disabled = !pk.length;
			return u;
		});
	},

	rtlBox(children) {
		const d = E('div', { 'class': 'cn-modal-body', 'dir': fa() ? 'rtl' : 'ltr' });
		children.forEach((c) => { if (c) d.appendChild(c); });
		return d;
	},

	upgradeAllDialog() {
		ui.showModal(t('upgrade_all'), [ E('p', { 'class': 'spinning' }, [ t('checking') ]) ]);

		Promise.all([
			this.refreshUpgCount(true),
			L.resolveDefault(callSystemInfo(), {})
		]).then(([ u, sys ]) => {
			const all = (u && u.packages) || [];
			const pk = all.filter((p) => !UPG_SKIP.test(p.name));
			const skip = all.filter((p) => UPG_SKIP.test(p.name));
			const avail = (((sys || {}).root || {}).avail || 0) * 1024;

			if (!pk.length) {
				ui.showModal(t('upgrade_all'), [
					this.rtlBox([ txt('p', null, t('upg_none')) ]),
					E('div', { 'class': 'right' }, [ E('button', { 'class': 'btn', 'click': ui.hideModal }, [ t('close') ]) ])
				]);
				return;
			}

			const list = E('ul', { 'class': 'cn-upg-list' });
			pk.forEach((p) => {
				const li = E('li');
				li.appendChild(txt('b', null, p.name));
				li.appendChild(txt('span', null, (p.old || '?') + '  \u2192  ' + (p.new || '?')));
				list.appendChild(li);
			});

			const body = [ txt('p', null, t('upg_confirm').replace('%d', num(pk.length))), list ];
			if (skip.length)
				body.push(txt('p', 'cn-upg-note', t('upg_skipped') + ' ' + skip.map((p) => p.name).join(', ')));
			if (avail && avail < 5 * 1048576)
				body.push(txt('div', 'cn-upg-warn', t('upg_space').replace('%s', fmtBytes(avail))));
			body.push(txt('div', 'cn-upg-info', t('upg_warn')));

			ui.showModal(t('upgrade_all'), [
				this.rtlBox(body),
				E('div', { 'class': 'right' }, [
					E('button', { 'class': 'btn', 'click': ui.hideModal }, [ t('cancel') ]),
					' ',
					E('button', {
						'class': 'btn cbi-button-action important',
						'click': () => {
							L.resolveDefault(callUpgStart(pk.map((p) => p.name)), { error: 'rpc' }).then((r) => {
								if (r && r.error && r.error != 'running') {
									ui.hideModal();
									ui.addNotification(null, E('p', {}, [ t('upg_fail').replace('%d', r.error) ]), 'error');
									return;
								}
								this.upgradeProgress();
							});
						}
					}, [ t('upgrade_all') + ' (' + num(pk.length) + ')' ])
				])
			]);
		});
	},

	upgradeProgress() {
		const pre = E('pre', { 'class': 'cn-upg-log' }, [ '...' ]);
		const stat = E('p', { 'class': 'spinning cn-upg-stat' });
		const btns = E('div', { 'class': 'right' });
		ui.showModal(t('upgrade_all'), [ this.rtlBox([ stat, txt('div', 'cn-upg-info', t('upg_wait')) ]), pre, btns ]);

		const t0 = Date.now();
		let fails = 0;
		const reload = () => E('button', { 'class': 'btn cbi-button-action important', 'click': () => location.reload() }, [ t('reload') ]);

		const tick = () => {
			L.resolveDefault(callUpgStatus(), null).then((st) => {
				if (!st || st.log == null) {
					if (++fails >= 6) {
						stat.className = 'cn-upg-stat warn';
						stat.textContent = t('upg_lost');
						btns.innerHTML = '';
						btns.appendChild(reload());
						return;
					}
					window.setTimeout(tick, 2500);
					return;
				}
				fails = 0;
				pre.textContent = st.log || '...';
				pre.scrollTop = pre.scrollHeight;

				if (st.running) {
					stat.textContent = t('upg_running').replace('%d', num(Math.round((Date.now() - t0) / 1000)));
					window.setTimeout(tick, 1500);
					return;
				}

				const ok = st.exit === 0;
				stat.className = 'cn-upg-stat ' + (ok ? 'ok' : 'bad');
				stat.textContent = ok ? t('upg_ok') : t('upg_fail').replace('%d', st.exit == null ? '?' : st.exit);
				btns.innerHTML = '';
				btns.appendChild(reload());
			});
		};
		tick();
	}
});
