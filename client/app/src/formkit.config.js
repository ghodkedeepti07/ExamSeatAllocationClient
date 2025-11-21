import "@formkit/themes/genesis"
import { genesisIcons } from "@formkit/icons"
import { generateClasses } from '@formkit/themes'

const config = {
  icons: { ...genesisIcons },
  config: {
    classes: generateClasses ({
        global: {
            outer: '$reset fk-group',
            messages: '$reset fk-messages',
            message: '$reset fk-message fk-message-error'
        },

        'family:text': {
            // outer: 'relative',
            wrapper: '$reset fk-wrapper',
            inner: '$reset fk-inner',
            label: '$reset fk-main-label',
            input: '$reset fk-text-input'
        },

        select: {
            wrapper: '$reset',
            inner: '$reset fk-inner',
            label: '$reset fk-main-label',
            input: '$reset fk-select-input',
            selectIcon: '$reset fk-select-icon'
        },

        textarea: {
            inner: '$reset fk-inner',
            label: '$reset fk-main-label',
            wrapper: '$reset fk-textarea-wrapper',
            input: '$reset fk-textarea-input'
        },

        file: {
            inner: '$reset fk-inner',
            label: '$reset fk-main-label',
            input: '$reset fk-file-input',
            fileList: '$reset fk-file-list-container',
            fileItem: '$reset fk-file-list',
            fileName: '$reset fk-file-name',
            noFiles: '$reset fk-file-nofile',
            fileItemIcon: '$reset fk-file-icon',
            noFilesIcon: '$reset fk-file-noicon',
            fileRemove: '$reset fk-file-removeall',
            fileRemoveIcon: '$reset fk-file-single-remove-icon'
        },

        'family:box': {
            // Radio FieldSet and legend default classes will be remove 
            fieldset: '$reset',

            // Main label
            legend: '$reset fk-main-label',

            // Chekbox + Radio Option Text label
            label: '$reset fk-label-text',

            // Radio options and option default class will be remove and new classes has been applied
            options: '$reset fk-options-group',
            option: '$reset fk-option',

            // Radio Circle
            decorator: '$reset fk-decorator',
            decoratorIcon: '$reset fk-decorator-icon'
        }
    }),
},
}

export default config
